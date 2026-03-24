package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.*;
import com.pbr6.ecodesafio.model.*;
import com.pbr6.ecodesafio.enums.StatusQuiz;
import com.pbr6.ecodesafio.repository.*;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/** Service responsável por gerenciar a alocação e status de quizzes para alunos */
@Service
public class AlunoQuizService {

  @Autowired private AlunoQuizRepository alunoQuizRepository;

  @Autowired private RespostaQuizRepository respostaQuizRepository;

  @Autowired private QuizRepository quizRepository;

  @Autowired private TurmaRepository turmaRepository;

  @Autowired private UsuarioRepository usuarioRepository;

  @Autowired private ConquistaService conquistaService;

  public List<AlunoQuizDTO> getQuizzesDisponiveis(Long alunoId) {
    List<AlunoQuiz> alunoQuizzes =
        alunoQuizRepository.findByAlunoIdAndStatusIn(
            alunoId, List.of(StatusQuiz.PENDING, StatusQuiz.IN_PROGRESS));

    return alunoQuizzes.stream().map(AlunoQuizDTO::new).collect(Collectors.toList());
  }

  public List<AlunoQuizDTO> getQuizzesConcluidos(Long alunoId) {
    List<AlunoQuiz> alunoQuizzes =
        alunoQuizRepository.findByAlunoIdAndStatus(alunoId, StatusQuiz.COMPLETED);

    return alunoQuizzes.stream().map(AlunoQuizDTO::new).collect(Collectors.toList());
  }

  public List<AlunoQuizDTO> getQuizzesByTurmaAndAluno(List<Long> turmaIds, Long alunoId) {
    List<AlunoQuiz> alunoQuizzes = alunoQuizRepository.findByTurmaIdsAndAlunoId(turmaIds, alunoId);

    return alunoQuizzes.stream().map(AlunoQuizDTO::new).collect(Collectors.toList());
  }

  @Transactional
  public void alocarQuizParaAluno(Usuario aluno, Quiz quiz) {
    // Verifica se já existe alocação
    if (alunoQuizRepository
        .findByAlunoIdAndQuizId(aluno.getId_usuario(), quiz.getId_quiz())
        .isPresent()) {
      return; // Já alocado, não faz nada
    }

    AlunoQuiz alunoQuiz = new AlunoQuiz(aluno, quiz, StatusQuiz.PENDING);
    alunoQuiz.setDataAlocacao(Instant.now());
    alunoQuizRepository.save(alunoQuiz);
  }

  @Transactional
  public void iniciarQuiz(Long alunoId, Long quizId) {
    AlunoQuiz alunoQuiz =
        alunoQuizRepository
            .findByAlunoIdAndQuizId(alunoId, quizId)
            .orElseThrow(() -> new EntityNotFoundException("Quiz não alocado para este aluno"));

    // Só muda o status se estiver PENDING
    if (alunoQuiz.getStatus() == StatusQuiz.PENDING) {
      alunoQuiz.setStatus(StatusQuiz.IN_PROGRESS);
      alunoQuiz.setDataInicio(Instant.now());
      alunoQuizRepository.save(alunoQuiz);
    }
  }

  @Transactional
  public void concluirQuiz(Long alunoId, Long quizId, Long pontuacao) {
    AlunoQuiz alunoQuiz =
        alunoQuizRepository
            .findByAlunoIdAndQuizId(alunoId, quizId)
            .orElseThrow(() -> new EntityNotFoundException("Quiz não alocado para este aluno"));

    alunoQuiz.setStatus(StatusQuiz.COMPLETED);
    alunoQuiz.setDataConclusao(Instant.now());
    alunoQuiz.setPontuacao(pontuacao);
    alunoQuiz.setTentativas(alunoQuiz.getTentativas() + 1);

    // Atualiza os pontos totais do aluno
    Usuario usuario = alunoQuiz.getAluno();
    if (usuario instanceof Aluno) {
      Aluno aluno = (Aluno) usuario;
      Long pontosAtuais = aluno.getPontosTotais() != null ? aluno.getPontosTotais() : 0L;
      aluno.setPontosTotais(pontosAtuais + pontuacao);
    }

    alunoQuizRepository.save(alunoQuiz);

    List<Conquista> conquistasPontos =
        conquistaService.verificarEDesbloquearConquistasPorPontos(alunoId);

    // 2. Contar quantos quizzes o aluno já completou
    Long quizzesCompletados =
        alunoQuizRepository.countByAlunoIdAndStatus(alunoId, StatusQuiz.COMPLETED);

    // 3. Verificar conquistas por número de quizzes completados
    List<Conquista> conquistasQuizzes =
        conquistaService.verificarConquistasQuizzes(alunoId, quizzesCompletados);

    // 4. Verificar se foi uma pontuação perfeita (100% de acertos)
    Quiz quiz = quizRepository.findById(quizId).orElse(null);
    if (quiz != null && pontuacao.equals(quiz.getPontos())) {
      conquistaService.verificarConquistasPontuacaoPerfeita(alunoId);
    }

    // Log das conquistas desbloqueadas
//    int totalConquistas = conquistasPontos.size() + conquistasQuizzes.size();
//    if (totalConquistas > 0) {
//      log.info(
//          "🎉 {} nova(s) conquista(s) desbloqueada(s) para aluno ID: {}", totalConquistas, alunoId);
//    }
  }

  public AlunoQuizDTO getAlunoQuizStatus(Long alunoId, Long quizId) {
    AlunoQuiz alunoQuiz =
        alunoQuizRepository
            .findByAlunoIdAndQuizId(alunoId, quizId)
            .orElseThrow(() -> new EntityNotFoundException("Quiz não alocado para este aluno"));

    return new AlunoQuizDTO(alunoQuiz);
  }

  public QuizResultadosProfessorDTO getResultadosQuizParaProfessor(Long quizId) {
    // Busca o quiz
    Quiz quiz =
        quizRepository
            .findById(quizId)
            .orElseThrow(() -> new EntityNotFoundException("Quiz não encontrado"));

    // Busca todos os alunos alocados a este quiz
    List<AlunoQuiz> alunosQuiz = alunoQuizRepository.findByQuizId(quizId);

    // Total de perguntas do quiz
    Long totalQuestions = (long) quiz.getPerguntasQuiz().size();

    // Lista de resultados dos alunos
    List<AlunoQuizResultadoDTO> studentResults = new ArrayList<>();
    long completedCount = 0;
    long totalScore = 0;

    for (AlunoQuiz alunoQuiz : alunosQuiz) {
      Usuario aluno = alunoQuiz.getAluno();

      // Conta quantas respostas corretas o aluno teve
      Long score =
          respostaQuizRepository.countCorrectAnswersByUsuarioAndQuiz(aluno.getId_usuario(), quizId);

      // Se o aluno completou, incrementa o contador
      if (alunoQuiz.getStatus() == StatusQuiz.COMPLETED) {
        completedCount++;
        totalScore += score;
      }

      // Cria o DTO do resultado do aluno
      AlunoQuizResultadoDTO resultado = new AlunoQuizResultadoDTO();
      resultado.setStudentId(aluno.getId_usuario().toString());
      resultado.setStudentName(aluno.getNome());
      resultado.setAvatarUrl("https://api.dicebear.com/7.x/lorelei/svg?seed=" + aluno.getNome());
      resultado.setScore(score);
      resultado.setTotalQuestions(totalQuestions);
      resultado.setStatus(alunoQuiz.getStatus().toString());

      studentResults.add(resultado);
    }

    // Calcula a média de acertos
    Double averageScore = completedCount > 0 ? (double) totalScore / completedCount : 0.0;

    // Cria o DTO de resposta
    QuizResultadosProfessorDTO resultados = new QuizResultadosProfessorDTO();
    resultados.setQuizTitle(quiz.getTitulo());
    resultados.setTotalParticipants((long) alunosQuiz.size());
    resultados.setCompletedCount(completedCount);
    resultados.setAverageScore(averageScore);
    resultados.setTotalQuestions(totalQuestions);
    resultados.setStudentResults(studentResults);

    return resultados;
  }

  public AlunoRespostaDTO getResultadosQuizDeAluno(Long quizId, Long alunoId) {
    var intermediario = alunoQuizRepository.findByAlunoIdAndQuizId(alunoId, quizId);
    Quiz quiz = null;
    Usuario aluno = null;
    if (intermediario.isPresent()) {
      aluno = intermediario.get().getAluno();
      quiz = intermediario.get().getQuiz();
    } else {
      throw new EntityNotFoundException("Aluno não encontrado");
    }
    Long pontuacao = intermediario.get().getPontuacao();
    Long score = respostaQuizRepository.countCorrectAnswersByUsuarioAndQuiz(alunoId, quizId);
    Long total_perguntas = (long) quiz.getPerguntasQuiz().size();
    List<RespostaQuiz> respostasAluno =
        respostaQuizRepository.findByUsuarioIdAndQuizId(alunoId, quizId);

    if (intermediario.get().getStatus() != StatusQuiz.COMPLETED) {
      return null;
    }

    return AlunoRespostaDTO.builder()
        .aluno_id(aluno.getId_usuario())
        .aluno_email(aluno.getEmail())
        .aluno_nome(aluno.getNome())
        .quiz_nome(quiz.getTitulo())
        .total_perguntas(total_perguntas)
        .acertos(score)
        .pontuacao(pontuacao)
        .respostas(respostasAluno.stream().map(RespostaQuizDTO::new).collect(Collectors.toList()))
        .perguntas(
            quiz.getPerguntasQuiz().stream().map(PerguntaQuizDTO::new).collect(Collectors.toList()))
        .build();
  }

  /**
   * Atribui um quiz para todos os alunos de uma turma específica
   *
   * @param quizId ID do quiz a ser atribuído
   * @param turmaId ID da turma cujos alunos receberão o quiz
   */
  @Transactional
  public void atribuirQuizParaTurma(Long quizId, Long turmaId) {
    // Busca o quiz
    Quiz quiz =
        quizRepository
            .findById(quizId)
            .orElseThrow(() -> new EntityNotFoundException("Quiz não encontrado"));

    // Busca a turma
    Turma turma =
        turmaRepository
            .findById(turmaId)
            .orElseThrow(() -> new EntityNotFoundException("Turma não encontrada"));

    // Busca todos os alunos da turma
    List<Usuario> alunos = usuarioRepository.findAlunosByTurmaId(turmaId);

    // Criar registro em aluno_quiz para cada aluno
    for (Usuario aluno : alunos) {
      // Verificar se já existe registro para este aluno e quiz
      if (!alunoQuizRepository.existsByUsuarioIdAndQuizId(aluno.getId_usuario(), quizId)) {
        AlunoQuiz alunoQuiz = new AlunoQuiz();
        alunoQuiz.setAluno(aluno);
        alunoQuiz.setQuiz(quiz);
        alunoQuiz.setStatus(StatusQuiz.PENDING);
        alunoQuiz.setPontuacao(0L);
        alunoQuiz.setDataAlocacao(Instant.now());
        alunoQuiz.setTentativas(0L);

        alunoQuizRepository.save(alunoQuiz);
      }
    }
  }
}

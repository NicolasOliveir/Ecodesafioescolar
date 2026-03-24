package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.*;
import com.pbr6.ecodesafio.model.*;
import com.pbr6.ecodesafio.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class QuizService {
    @Autowired
    private QuizRepository quizRepository;
    @Autowired
    private TurmaRepository turmaRepository;
    @Autowired
    private PerguntaQuizRepository perguntaQuizRepository;
    @Autowired
    private AlternativaQuizRepository alternativaQuizRepository;
    @Autowired
    private RespostaQuizRepository respostaQuizRepository;
    @Autowired
    private UsuarioService usuarioService;
    @Autowired
    private TurmaService turmaService;
    @Autowired
    private OpenAiService openAiService;
    @Autowired
    private AlunoQuizService alunoQuizService;

    public List<QuizDTO> getAllQuizzes() {
        return quizRepository.findAll().stream().map(QuizDTO::new).toList();
    }

    @Transactional
    public QuizDTO getQuizById(Long id) {
        return quizRepository.findById(id).map(QuizDTO::new).orElse(null);
    }

    @Transactional
    public QuizDTO createQuiz(QuizDTO quizDTO) {
        Quiz quiz = new Quiz(quizDTO);
        quiz.setCriado_em(Instant.now());
        quiz.setAtualizado_em(Instant.now());

        if (quizDTO.getTurma_id() != null && !quizDTO.getTurma_id().isEmpty()) {
            List<Turma> turmas = turmaRepository.findAllById(quizDTO.getTurma_id());
            quiz.setTurmas(turmas);
        }

        if (quizDTO.getPerguntas() != null && !quizDTO.getPerguntas().isEmpty()) {
            List<PerguntaQuiz> perguntas = new ArrayList<>();
            for (PerguntaQuizDTO perguntaDTO : quizDTO.getPerguntas()) {
                PerguntaQuiz pergunta = new PerguntaQuiz(perguntaDTO);
                pergunta.setQuiz(quiz);
                pergunta.setCreated_at(Instant.now());

                if (perguntaDTO.getAlternativas() != null && !perguntaDTO.getAlternativas().isEmpty()) {
                    List<AlternativaQuiz> alternativas = new ArrayList<>();
                    for (AlternativaQuizDTO alternativaDTO : perguntaDTO.getAlternativas()) {
                        AlternativaQuiz alternativa = new AlternativaQuiz(alternativaDTO);
                        alternativa.setPerguntaQuiz(pergunta);
                        alternativa.setCreated_at(Instant.now());
                        alternativas.add(alternativa);
                    }
                    pergunta.setAlternativasQuiz(alternativas);
                }
                perguntas.add(pergunta);
            }
            quiz.setPerguntasQuiz(perguntas);
        }
        Quiz savedQuiz = quizRepository.save(quiz);

        // Criar registros em aluno_quiz para todos os alunos das turmas
        if (savedQuiz.getTurmas() != null && !savedQuiz.getTurmas().isEmpty()) {
            for (Turma turma : savedQuiz.getTurmas()) {
                alunoQuizService.atribuirQuizParaTurma(savedQuiz.getId_quiz(), turma.getId_turma());
            }
        }

        return new QuizDTO(savedQuiz);
    }

    @Transactional
    public QuizDTO updateQuiz(Long id, QuizDTO quizDTO) {
        Quiz quiz = quizRepository.findById(id).orElse(null);
        if (quiz != null) {
            quiz.atualizar(quizDTO);

            // Update turmas if provided
            if (quizDTO.getTurma_id() != null && !quizDTO.getTurma_id().isEmpty()) {
                List<Turma> turmas = turmaRepository.findAllById(quizDTO.getTurma_id());
                quiz.setTurmas(turmas);
            }

            Quiz savedQuiz = quizRepository.save(quiz);

            // Atribuir quiz aos novos alunos das turmas atualizadas
            if (savedQuiz.getTurmas() != null && !savedQuiz.getTurmas().isEmpty()) {
                for (Turma turma : savedQuiz.getTurmas()) {
                    alunoQuizService.atribuirQuizParaTurma(savedQuiz.getId_quiz(), turma.getId_turma());
                }
            }

            return new QuizDTO(savedQuiz);
        }
        return null;
    }

    public void deleteQuiz(Long id) {
        quizRepository.deleteById(id);
    }

    @Transactional
    public QuizResultDTO submitQuiz(Long userId, SubmitQuizRequest request) {
        Usuario usuario = usuarioService.getUsuarioEntityById(userId);
        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow(() -> new RuntimeException("Quiz não encontrado"));

        // Validar se todas as perguntas foram respondidas
        if (request.getRespostas().size() != quiz.getPerguntasQuiz().size()) {
            throw new IllegalArgumentException("Todas perguntas devem ser respondidas");
        }

        // Criar respostas
        List<RespostaQuiz> respostas = new ArrayList<>();
        Long totalPontos = 0L;
        Long acertos = 0L;

        for (Map.Entry<Long, Long> entry : request.getRespostas().entrySet()) {
            PerguntaQuiz pergunta = perguntaQuizRepository.findById(entry.getKey())
                    .orElseThrow(() -> new RuntimeException("Pergunta não encontrada"));
            AlternativaQuiz alternativa = alternativaQuizRepository.findById(entry.getValue())
                    .orElseThrow(() -> new RuntimeException("Alternativa não encontrada"));

            // Validar se a alternativa pertence à pergunta
            if (!alternativa.getPerguntaQuiz().getId().equals(pergunta.getId())) {
                throw new IllegalArgumentException("Alternativa não pertence à pergunta");
            }

            RespostaQuiz resposta = new RespostaQuiz();
            resposta.setUsuario(usuario);
            resposta.setPergunta(pergunta);
            resposta.setAlternativaEscolhida(alternativa);
            resposta.setQuiz(quiz);
            resposta.setCreated_at(Instant.now());

            respostas.add(resposta);

            if (resposta.isCorreta()) {
                acertos++;
            }
        }
        totalPontos = quiz.getPontos() * acertos / (long) quiz.getPerguntasQuiz().size();

        // Atualizar status do AlunoQuiz para COMPLETED
        alunoQuizService.concluirQuiz(userId, request.getQuizId(), totalPontos);

        respostaQuizRepository.saveAll(respostas);

        return new QuizResultDTO(
                quiz.getTitulo(),
                (long) respostas.size(),
                acertos,
                totalPontos,
                respostas.stream()
                        .map(RespostaQuizDTO::new)
                        .toList()
        );
    }

    @Transactional
    public QuizDTO gerarQuizComIA(QuizAIRequestDTO request, Long turmaId) {
        // Gera o quiz usando ChatGPT
        QuizAIResponseDTO aiResponse = openAiService.gerarQuiz(request);

        // Converte a resposta da IA para QuizDTO
        QuizDTO quizDTO = new QuizDTO();
        quizDTO.setTitulo(aiResponse.getTitulo());
        quizDTO.setDescricao(aiResponse.getDescricao());
        quizDTO.setPontos(aiResponse.getPontos());
        quizDTO.setCriado_por_ia(true);
        quizDTO.setStatus("ativo");

        // Suportar uma única turma (para compatibilidade com código legado)
        if (turmaId != null) {
            quizDTO.setTurma_id(List.of(turmaId));
        }

        // Converte perguntas e alternativas
        List<PerguntaQuizDTO> perguntasDTO = new ArrayList<>();
        for (QuizAIResponseDTO.PerguntaAIDTO perguntaAI : aiResponse.getPerguntas()) {
            PerguntaQuizDTO perguntaDTO = new PerguntaQuizDTO();
            perguntaDTO.setEnunciado(perguntaAI.getEnunciado());
            perguntaDTO.setTipo(perguntaAI.getTipo());
            perguntaDTO.setOrdem(perguntaAI.getOrdem());

            List<AlternativaQuizDTO> alternativasDTO = new ArrayList<>();
            for (QuizAIResponseDTO.AlternativaAIDTO alternativaAI : perguntaAI.getAlternativas()) {
                AlternativaQuizDTO alternativaDTO = new AlternativaQuizDTO();
                alternativaDTO.setTexto(alternativaAI.getTexto());
                alternativaDTO.setCorreta(alternativaAI.getCorreta());
                alternativaDTO.setOrdem(alternativaAI.getOrdem());
                alternativasDTO.add(alternativaDTO);
            }
            perguntaDTO.setAlternativas(alternativasDTO);
            perguntasDTO.add(perguntaDTO);
        }
        quizDTO.setPerguntas(perguntasDTO);
        return quizDTO;
    }

    public List<QuizDTO> getQuizzesByTurma(List<Long> id) {
        List<Quiz> quizzes = quizRepository.findQuizzesByTurmaId(id);
        return quizzes.stream().map(QuizDTO::new).toList();
    }
}

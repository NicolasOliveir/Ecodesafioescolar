package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.AlunoDTO;
import com.pbr6.ecodesafio.dto.SessionDTO;
import com.pbr6.ecodesafio.model.*;
import com.pbr6.ecodesafio.repository.AlunoQuizRepository;
import com.pbr6.ecodesafio.repository.AlunoRepository;
import com.pbr6.ecodesafio.repository.EscolaRepository;
import com.pbr6.ecodesafio.repository.TurmaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AlunoService {

  @Autowired private AlunoRepository alunoRepository;

  @Autowired private TurmaRepository turmaRepository;

  @Autowired private EscolaRepository escolaRepository;

  private static final String CHARACTERS =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  private static final int PASSWORD_LENGTH = 10;
    @Autowired
    @org.springframework.context.annotation.Lazy
    private LoginService loginService;
    @Autowired
    private AlunoQuizRepository alunoQuizRepository;

    private String gerarSenhaProvisoria() {
    SecureRandom random = new SecureRandom();
    return random
        .ints(PASSWORD_LENGTH, 0, CHARACTERS.length())
        .mapToObj(CHARACTERS::charAt)
        .map(String::valueOf)
        .collect(Collectors.joining());
  }

  @Transactional
  public AlunoDTO criar(AlunoDTO dto) {
    Turma turma =
        turmaRepository
            .findById(dto.getTurma_id())
            .orElseThrow(() -> new RuntimeException("Turma não encontrada"));

    Escola escola =
        escolaRepository
            .findById(dto.getEscola_id())
            .orElseThrow(() -> new RuntimeException("Escola não encontrada"));

    Aluno aluno = new Aluno(dto, turma, escola);
    aluno = alunoRepository.save(aluno);

    var senha = gerarSenhaProvisoria();
    loginService.createLogin(dto.getEmail(),dto.getPerfil(),senha);
    return new AlunoDTO(aluno, senha);
  }

  public AlunoDTO buscarPorId(Long id) {
    Aluno aluno =
        alunoRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Aluno não encontrado"));
    return new AlunoDTO(aluno);
  }

  public List<AlunoDTO> listarTodos() {
    return alunoRepository.findAll().stream().map(AlunoDTO::new).collect(Collectors.toList());
  }

  public List<AlunoDTO> listarPorTurma(Long turmaId) {
    return alunoRepository.findByTurmaId_turma(turmaId).stream()
        .map(AlunoDTO::new)
        .collect(Collectors.toList());
  }

  public List<AlunoDTO> listarPorEscola(Long escolaId) {
    return alunoRepository.findByEscola_idEscola(escolaId).stream()
        .map(AlunoDTO::new)
        .collect(Collectors.toList());
  }

  @Transactional
  public AlunoDTO atualizar(Long id, AlunoDTO dto) {
    Aluno aluno =
        alunoRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Aluno não encontrado"));

    aluno.atualizar(dto);

    if (dto.getTurma_id() != null
        && (aluno.getTurma() == null
            || !dto.getTurma_id().equals(aluno.getTurma().getId_turma()))) {
      Turma turma =
          turmaRepository
              .findById(dto.getTurma_id())
              .orElseThrow(() -> new RuntimeException("Turma não encontrada"));
      aluno.setTurma(turma);
    }

    if (dto.getEscola_id() != null
        && !dto.getEscola_id().equals(aluno.getEscola().getCodigo_escola())) {
      Escola escola =
          escolaRepository
              .findById(dto.getEscola_id())
              .orElseThrow(() -> new RuntimeException("Escola não encontrada"));
      aluno.setEscola(escola);
    }

    aluno = alunoRepository.save(aluno);
    return new AlunoDTO(aluno);
  }

  @Transactional
  public void deletar(Long id) {
    Aluno aluno =
        alunoRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Aluno não encontrado"));
    alunoRepository.delete(aluno);
  }

    public void adicionaDesafio(Aluno aluno, Desafio desafio) {
        List<Desafio> desafios = aluno.getDesafios();
        desafios.add(desafio);
        aluno.setDesafios(desafios);
        alunoRepository.save(aluno);
    }

    public void adicionaQuiz(Aluno aluno, Quiz quiz) {
        var quizzes = aluno.getQuizzes();
        quizzes.add(quiz);
        aluno.setQuizzes(quizzes);
        alunoRepository.save(aluno);
    }

    public Long getPontos(Long id) {
        return alunoRepository.findById(id).map(Aluno::getPontosTotais).orElse(0L);
    }

    public SessionDTO retornaAlunoPorLogin(Long id) {
        return alunoRepository.findById(id).map(SessionDTO::new).orElseThrow();
    }
}

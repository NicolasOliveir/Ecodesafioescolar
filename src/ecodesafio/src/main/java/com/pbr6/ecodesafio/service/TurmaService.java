package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.model.*;
import com.pbr6.ecodesafio.repository.EscolaRepository;
import com.pbr6.ecodesafio.repository.ProfessorRepository;
import com.pbr6.ecodesafio.repository.TurmaRepository;
import com.pbr6.ecodesafio.dto.TurmaDTO;

import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TurmaService {
  @Autowired private TurmaRepository turmaRepository;
  @Autowired private EscolaRepository escolaRepository;
  @Autowired private ProfessorRepository professorRepository;
  @Autowired private UsuarioService usuarioService;
  @Autowired private AlunoService alunoService;
  @Autowired private AlunoQuizService alunoQuizService;

  public List<TurmaDTO> getAllTurmas() {
    return turmaRepository.findAll().stream().map(TurmaDTO::new).toList();
  }

  public List<Long> getAllTurmasByProfessor(Long idProfessor) {
    return turmaRepository.findByProfessorIdUsuario(idProfessor).stream()
        .map(Turma::getId_turma)
        .toList();
  }

  public List<TurmaDTO> retornaTodasAsTurmaDoProfessor(Long idProfessor) {
    return turmaRepository.findByProfessorIdUsuario(idProfessor).stream()
        .map(TurmaDTO::new)
        .toList();
  }

  public void createTurma(TurmaDTO turmaDTO) {
    if (turmaDTO.getId_Escola() == null)
      throw new IllegalArgumentException("O ID da escola é obrigatório para criar uma turma.");
    Escola escola = escolaRepository.findById(turmaDTO.getId_Escola()).orElse(null);
    if (escola == null) throw new EntityNotFoundException("Escola não encontrada");

    Professor professor = null;
    if (turmaDTO.getProfessor_id() != null) {
      professor =
          professorRepository
              .findById(turmaDTO.getProfessor_id())
              .orElseThrow(() -> new EntityNotFoundException("Professor não encontrado"));
    }

    Turma turma = new Turma(turmaDTO, escola, professor);
    turmaRepository.save(turma);
  }

  public void updateTurma(Long id, TurmaDTO turmaDTO) {
    Turma turma = turmaRepository.findById(id).orElse(null);
    if (turma != null) {
      turma.atualizar(turmaDTO);

      if (turmaDTO.getProfessor_id() != null) {
        Professor professor =
            professorRepository
                .findById(turmaDTO.getProfessor_id())
                .orElseThrow(() -> new EntityNotFoundException("Professor não encontrado"));
        turma.setProfessor(professor);
      }

      turmaRepository.save(turma);
    }
  }

  public void deleteTurma(Long id) {
    turmaRepository.deleteById(id);
  }

  public TurmaDTO getTurmaById(Long id) {
    return turmaRepository.findById(id).map(TurmaDTO::new).orElse(null);
  }

  public TurmaDTO getTurmaByIdUsuario(Long id) {
      return new TurmaDTO(turmaRepository.findByUsuarioId(id));
  }

  public List<TurmaDTO> getTurmasByEscola(Long escolaId) {
    return turmaRepository.findAllByEscola_codigo_escola(escolaId).stream()
        .map(TurmaDTO::new)
        .toList();
  }

  public void associarProfessor(Long turmaId, Long professorId) {
    Turma turma =
        turmaRepository
            .findById(turmaId)
            .orElseThrow(() -> new EntityNotFoundException("Turma não encontrada"));

    Professor professor =
        professorRepository
            .findById(professorId)
            .orElseThrow(() -> new EntityNotFoundException("Professor não encontrado"));

    turma.setProfessor(professor);
    turmaRepository.save(turma);
  }

  public void removerProfessor(Long turmaId) {
    Turma turma =
        turmaRepository
            .findById(turmaId)
            .orElseThrow(() -> new EntityNotFoundException("Turma não encontrada"));

    turma.setProfessor(null);
    turmaRepository.save(turma);
  }

  public void alocaAlunosDesafio(Long turmaId, Desafio desafio) {
    Turma turma =
        turmaRepository
            .findById(turmaId)
            .orElseThrow(() -> new EntityNotFoundException("Turma não encontrada"));
    turma.getUsuarios().stream()
        .forEach(
            usuario -> {
              alunoService.adicionaDesafio(usuario, desafio);
            });
  }

  public void alocaAlunosQuiz(Long turmaId, Quiz quiz) {
    Turma turma =
        turmaRepository
            .findById(turmaId)
            .orElseThrow(() -> new EntityNotFoundException("Turma não encontrada"));
    turma.getUsuarios().stream()
        .forEach(usuario -> alunoQuizService.alocarQuizParaAluno(usuario, quiz));
  }
}

package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.ProfessorDTO;
import com.pbr6.ecodesafio.dto.SessionDTO;
import com.pbr6.ecodesafio.model.Escola;
import com.pbr6.ecodesafio.model.Professor;
import com.pbr6.ecodesafio.repository.EscolaRepository;
import com.pbr6.ecodesafio.repository.ProfessorRepository;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProfessorService {

  @Autowired private ProfessorRepository professorRepository;

  @Autowired private EscolaRepository escolaRepository;

  @Autowired private TurmaService turmaService;

  @Autowired
  @org.springframework.context.annotation.Lazy
  private LoginService loginService;

  private static final String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  private static final int PASSWORD_LENGTH = 10;

  private String gerarSenhaProvisoria() {
    SecureRandom random = new SecureRandom();
    return random.ints(PASSWORD_LENGTH, 0, CHARACTERS.length())
        .mapToObj(CHARACTERS::charAt)
        .map(String::valueOf)
        .collect(Collectors.joining());
  }

  @Transactional
  public ProfessorDTO criar(ProfessorDTO dto) {
    Escola escola =
        escolaRepository
            .findById(dto.getEscola_id())
            .orElseThrow(() -> new RuntimeException("Escola não encontrada"));

    Professor professor = new Professor(dto, escola);
    professor = professorRepository.save(professor);

    // Associa as turmas ao professor depois de salvá-lo (quando já tem ID)
    if (dto.getTurmas_ids() != null && !dto.getTurmas_ids().isEmpty()) {
      for (Long turmaId : dto.getTurmas_ids()) {
        turmaService.associarProfessor(turmaId, professor.getId_usuario());
      }
    }

    var senha = gerarSenhaProvisoria();
    loginService.createLogin(dto.getEmail(), dto.getPerfil(), senha);
    return new ProfessorDTO(professor, senha);
  }

  public ProfessorDTO buscarPorId(Long id) {
    Professor professor =
        professorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Professor não encontrado"));
    return new ProfessorDTO(professor);
  }

  public List<ProfessorDTO> listarTodos() {
    return professorRepository.findAll().stream()
        .map(ProfessorDTO::new)
        .collect(Collectors.toList());
  }

  public List<ProfessorDTO> listarPorEscola(Long escolaId) {
    return professorRepository.findByEscola_idEscola(escolaId).stream()
        .map(ProfessorDTO::new)
        .collect(Collectors.toList());
  }

  public List<ProfessorDTO> listarAtivos() {
    return professorRepository.findByAtivoTrue().stream()
        .map(ProfessorDTO::new)
        .collect(Collectors.toList());
  }

  @Transactional
  public ProfessorDTO atualizar(Long id, ProfessorDTO dto) {
    Professor professor =
        professorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Professor não encontrado"));

    professor.atualizar(dto);

    if (dto.getEscola_id() != null
        && !dto.getEscola_id().equals(professor.getEscola().getCodigo_escola())) {
      Escola escola =
          escolaRepository
              .findById(dto.getEscola_id())
              .orElseThrow(() -> new RuntimeException("Escola não encontrada"));
      professor.setEscola(escola);
    }

    // Atualiza associação de turmas se fornecido
    if (dto.getTurmas_ids() != null) {
      // Remove professor de todas as turmas atuais
      List<Long> turmasAtuais = turmaService.getAllTurmasByProfessor(id);
      for (Long turmaId : turmasAtuais) {
        turmaService.removerProfessor(turmaId);
      }

      // Associa professor às novas turmas
      for (Long turmaId : dto.getTurmas_ids()) {
        turmaService.associarProfessor(turmaId, id);
      }
    }

    professor = professorRepository.save(professor);
    return new ProfessorDTO(professor);
  }

  @Transactional
  public void deletar(Long id) {
    Professor professor =
        professorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Professor não encontrado"));
    professorRepository.delete(professor);
  }

  @Transactional
  public void desativar(Long id) {
    Professor professor =
        professorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Professor não encontrado"));
    professor.setAtivo(false);
    professorRepository.save(professor);
  }

  @Transactional
  public void ativar(Long id) {
    Professor professor =
        professorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Professor não encontrado"));
    professor.setAtivo(true);
    professorRepository.save(professor);
  }

    public SessionDTO retornaSessaoProfessor(Long id) {
      return professorRepository.findById(id).map(SessionDTO::new).orElseThrow();
    }
}


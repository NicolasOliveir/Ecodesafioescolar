package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.EscolaDTO;
import com.pbr6.ecodesafio.dto.EscolaUpdateDTO;
import com.pbr6.ecodesafio.model.Escola;
import com.pbr6.ecodesafio.model.Turma;
import com.pbr6.ecodesafio.model.Usuario;
import com.pbr6.ecodesafio.repository.EscolaRepository;
import com.pbr6.ecodesafio.repository.TurmaRepository;
import com.pbr6.ecodesafio.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EscolaService {
  private final EscolaRepository repository;
  private final TurmaRepository turmaRepository;
  private final UsuarioRepository usuarioRepository;

  public EscolaService(
      EscolaRepository repository,
      TurmaRepository turmaRepository,
      UsuarioRepository usuarioRepository) {
    this.repository = repository;
    this.turmaRepository = turmaRepository;
    this.usuarioRepository = usuarioRepository;
  }

  @Transactional(readOnly = true)
  public List<EscolaDTO> findAll() {
    return repository.findAll().stream().map(EscolaDTO::new).toList();
  }

  @Transactional(readOnly = true)
  public EscolaDTO findById(Long id) {
    return repository.findById(id).map(EscolaDTO::new).orElse(null);
  }

  @Transactional
  public EscolaDTO create(EscolaDTO escola) {
    Escola novaEscola = new Escola(escola);
    repository.save(novaEscola);
    if (escola.getId_Turma() != null || escola.getId_Usuario() != null) {
      var turma = turmaRepository.findAllByEscola_codigo_escola(escola.getCodigo_escola());
      var usuario = usuarioRepository.findByEscola_idEscola(escola.getCodigo_escola());
      return new EscolaDTO(novaEscola, turma, usuario);
    } else {
      return new EscolaDTO(novaEscola);
    }
  }

  @Transactional
  public EscolaDTO update(Long id, EscolaUpdateDTO escola) {
    Escola escolaExistente = repository.findById(id).orElse(null);
    if (escolaExistente != null) {
      escolaExistente.atualizar(escola);
      return new EscolaDTO(
          escolaExistente,
          getTurmas(escolaExistente.getCodigo_escola()),
          getUsuarios(escolaExistente.getCodigo_escola()));
    } else throw new RuntimeException("Escola com id " + id + " não encontrada");
  }

  @Transactional
  public void delete(Long id) {
    if (!repository.existsById(id)) {
      throw new EntityNotFoundException("Escola com id " + id + " não encontrada");
    }
    repository.deleteById(id);
  }

  private List<Turma> getTurmas(Long idEscola) {
    return turmaRepository.findAllByEscola_codigo_escola(idEscola);
  }
  ;

  private List<Usuario> getUsuarios(Long idEscola) {
    return usuarioRepository.findByEscola_idEscola(idEscola);
  }
}

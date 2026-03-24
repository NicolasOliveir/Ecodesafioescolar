package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.AdministradorDTO;
import com.pbr6.ecodesafio.dto.SessionDTO;
import com.pbr6.ecodesafio.model.Administrador;
import com.pbr6.ecodesafio.model.Escola;
import com.pbr6.ecodesafio.repository.AdministradorRepository;
import com.pbr6.ecodesafio.repository.EscolaRepository;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdministradorService {

  @Autowired private AdministradorRepository administradorRepository;

  @Autowired private EscolaRepository escolaRepository;

  @Autowired
  @Lazy
  private LoginService loginService;

  private static final String CHARACTERS =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  private static final int PASSWORD_LENGTH = 10;

  private String gerarSenhaProvisoria() {
    java.security.SecureRandom random = new java.security.SecureRandom();
    return random
        .ints(PASSWORD_LENGTH, 0, CHARACTERS.length())
        .mapToObj(CHARACTERS::charAt)
        .map(String::valueOf)
        .collect(Collectors.joining());
  }

  @Transactional
  public AdministradorDTO criar(AdministradorDTO dto) {
    Optional<Escola> escola = null;
    if (dto.getEscola_id() != null) {
      escola = escolaRepository.findById(dto.getEscola_id());
    }

    Administrador administrador = new Administrador(dto, escola);
    administrador = administradorRepository.save(administrador);

    var senha = gerarSenhaProvisoria();
    loginService.createLogin(dto.getEmail(), dto.getPerfil(), senha);

    return new AdministradorDTO(administrador, senha);
  }

  public AdministradorDTO buscarPorId(Long id) {
    Administrador administrador =
        administradorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Administrador não encontrado"));
    return new AdministradorDTO(administrador);
  }

  public List<AdministradorDTO> listarTodos() {
    return administradorRepository.findAll().stream()
        .map(AdministradorDTO::new)
        .collect(Collectors.toList());
  }

  public List<AdministradorDTO> listarPorEscola(Long escolaId) {
    return administradorRepository.findByEscola_idEscola(escolaId).stream()
        .map(AdministradorDTO::new)
        .collect(Collectors.toList());
  }

  public List<AdministradorDTO> listarAtivos() {
    return administradorRepository.findByAtivoTrue().stream()
        .map(AdministradorDTO::new)
        .collect(Collectors.toList());
  }

  @Transactional
  public AdministradorDTO atualizar(Long id, AdministradorDTO dto) {
    Administrador administrador =
        administradorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Administrador não encontrado"));

    administrador.atualizar(dto);

    if (dto.getEscola_id() != null
        && !dto.getEscola_id().equals(administrador.getEscola().getCodigo_escola())) {
      Escola escola =
          escolaRepository
              .findById(dto.getEscola_id())
              .orElseThrow(() -> new RuntimeException("Escola não encontrada"));
      administrador.setEscola(escola);
    }

    administrador = administradorRepository.save(administrador);
    return new AdministradorDTO(administrador);
  }

  @Transactional
  public void deletar(Long id) {
    Administrador administrador =
        administradorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Administrador não encontrado"));
    administradorRepository.delete(administrador);
  }

  @Transactional
  public void desativar(Long id) {
    Administrador administrador =
        administradorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Administrador não encontrado"));
    administrador.setAtivo(false);
    administradorRepository.save(administrador);
  }

  @Transactional
  public void ativar(Long id) {
    Administrador administrador =
        administradorRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Administrador não encontrado"));
    administrador.setAtivo(true);
    administradorRepository.save(administrador);
  }

  public SessionDTO retornaSessaoAdministrador(Long id) {
    return administradorRepository.findById(id).map(SessionDTO::new).orElseThrow();
  }
}

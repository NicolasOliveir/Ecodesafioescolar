package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.GestorEscolaDTO;
import com.pbr6.ecodesafio.dto.SessionDTO;
import com.pbr6.ecodesafio.model.Escola;
import com.pbr6.ecodesafio.model.GestorEscola;
import com.pbr6.ecodesafio.model.Login;
import com.pbr6.ecodesafio.repository.EscolaRepository;
import com.pbr6.ecodesafio.repository.GestorEscolaRepository;
import java.util.List;
import java.util.stream.Collectors;

import com.pbr6.ecodesafio.repository.LoginRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class GestorEscolaService {

  @Autowired private GestorEscolaRepository gestorEscolaRepository;

  @Autowired private EscolaRepository escolaRepository;

  @Autowired
  @Lazy
  private LoginService loginService;
  @Autowired
  private LoginRepository loginRepository;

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
  public GestorEscolaDTO criar(GestorEscolaDTO dto) {
    if (dto.getEscola_id() == null) {
      throw new IllegalArgumentException("O ID da escola é obrigatório para criar um Gestor de Escola");
    }

    Escola escola = escolaRepository.findById(dto.getEscola_id())
        .orElseThrow(() -> new RuntimeException("Escola não encontrada"));

    GestorEscola gestorEscola = new GestorEscola(
        dto.getNome(),
        dto.getEmail(),
        dto.getAtivo(),
        dto.getData_nascimento(),
        escola
    );
    gestorEscola = gestorEscolaRepository.save(gestorEscola);

    String senha = gerarSenhaProvisoria();
    loginService.createLogin(dto.getEmail(), "GESTOR_ESCOLA", senha);

    return new GestorEscolaDTO(gestorEscola, senha);
  }

  public GestorEscolaDTO buscarPorId(Long id) {
    GestorEscola gestorEscola =
        gestorEscolaRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Gestor de Escola não encontrado"));
    return new GestorEscolaDTO(gestorEscola);
  }

  public List<GestorEscolaDTO> listarTodos() {
    return gestorEscolaRepository.findAll().stream()
        .map(GestorEscolaDTO::new)
        .collect(Collectors.toList());
  }

  public List<GestorEscolaDTO> listarPorEscola(Long escolaId) {
    return gestorEscolaRepository.findByEscola_idEscola(escolaId).stream()
        .map(GestorEscolaDTO::new)
        .collect(Collectors.toList());
  }

  public List<GestorEscolaDTO> listarAtivos() {
    return gestorEscolaRepository.findByAtivoTrue().stream()
        .map(GestorEscolaDTO::new)
        .collect(Collectors.toList());
  }

  @Transactional
  public GestorEscolaDTO atualizar(Long id, GestorEscolaDTO dto) {
    GestorEscola gestorEscola =
        gestorEscolaRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Gestor de Escola não encontrado"));

    gestorEscola.atualizar(
        dto.getNome(),
        dto.getEmail(),
        dto.getAtivo(),
        dto.getData_nascimento()
    );

    gestorEscola = gestorEscolaRepository.save(gestorEscola);
    return new GestorEscolaDTO(gestorEscola);
  }

  @Transactional
  public void deletar(Long id) {
    GestorEscola gestorEscola =
        gestorEscolaRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Gestor de Escola não encontrado"));

    gestorEscolaRepository.delete(gestorEscola);
  }

  @Transactional
  public GestorEscolaDTO desativar(Long id) {
    GestorEscola gestorEscola =
        gestorEscolaRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Gestor de Escola não encontrado"));

    gestorEscola.setAtivo(false);
    gestorEscola = gestorEscolaRepository.save(gestorEscola);

    return new GestorEscolaDTO(gestorEscola);
  }

  @Transactional
  public GestorEscolaDTO ativar(Long id) {
    GestorEscola gestorEscola =
        gestorEscolaRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Gestor de Escola não encontrado"));

    gestorEscola.setAtivo(true);
    gestorEscola = gestorEscolaRepository.save(gestorEscola);

    return new GestorEscolaDTO(gestorEscola);
  }

    public SessionDTO retornaSessaoEscola(Long id) {
        return gestorEscolaRepository.findById(id).map(SessionDTO::new).orElseThrow();
    }

    public Long getEscolaIdByGestor(Long gestorId) {
        return gestorEscolaRepository.findById(gestorId)
            .map(gestor -> gestor.getEscola().getCodigo_escola())
            .orElse(null);
    }

    public boolean gestorTemPermissaoNaEscola(Long gestorId, Long escolaId) {
        Long escolaDoGestor = getEscolaIdByGestor(gestorId);
        return escolaDoGestor != null && escolaDoGestor.equals(escolaId);
    }

    public Long getEscolaIdByLoginId(Long idLogin) {
        Login login = loginRepository.findById(idLogin)
                .orElseThrow(() -> new RuntimeException("Login não encontrado"));

        GestorEscola gestor = gestorEscolaRepository.findByEmail(login.getEmail());
        if (gestor == null) {
            throw new RuntimeException("Gestor não encontrado");
        }

        return gestor.getEscola().getCodigo_escola();
    }

}


package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.ConquistaDTO;
import com.pbr6.ecodesafio.dto.SessionDTO;
import com.pbr6.ecodesafio.model.AlunoConquista;
import com.pbr6.ecodesafio.model.Conquista;
import com.pbr6.ecodesafio.service.ConquistaService;
import com.pbr6.ecodesafio.service.LoginService;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/conquistas")
@RequiredArgsConstructor
public class ConquistaController {

  private final ConquistaService conquistaService;
    private final LoginService loginService;

    @GetMapping
  public ResponseEntity<List<ConquistaDTO>> listarTodasConquistas() {
    List<Conquista> conquistas = conquistaService.listarTodasConquistas();
    List<ConquistaDTO> dtos =
        conquistas.stream().map(ConquistaDTO::new).collect(Collectors.toList());
    return ResponseEntity.ok(dtos);
  }

  @GetMapping("/aluno/{alunoId}")
  public ResponseEntity<List<ConquistaDTO>> getConquistasDoAluno(@PathVariable Long alunoId) {
    List<AlunoConquista> alunoConquistas = conquistaService.getConquistasDoAluno(alunoId);

    List<ConquistaDTO> dtos =
        alunoConquistas.stream()
            .map(
                ac -> {
                  ConquistaDTO dto = new ConquistaDTO(ac.getConquista());
                  dto.setDesbloqueadaEm(ac.getDesbloqueadaEm());
                  dto.setVisualizada(ac.getVisualizada());
                  return dto;
                })
            .collect(Collectors.toList());

    return ResponseEntity.ok(dtos);
  }

  @GetMapping("/aluno/{alunoId}/nao-visualizadas")
  public ResponseEntity<List<ConquistaDTO>> getConquistasNaoVisualizadas(
      @PathVariable Long alunoId) {
    List<AlunoConquista> alunoConquistas = conquistaService.getConquistasNaoVisualizadas(alunoId);

    List<ConquistaDTO> dtos =
        alunoConquistas.stream()
            .map(
                ac -> {
                  ConquistaDTO dto = new ConquistaDTO(ac.getConquista());
                  dto.setDesbloqueadaEm(ac.getDesbloqueadaEm());
                  dto.setVisualizada(false);
                  return dto;
                })
            .collect(Collectors.toList());

    return ResponseEntity.ok(dtos);
  }

  @PutMapping("/visualizar/{id}")
  public ResponseEntity<Void> marcarComoVisualizada(@PathVariable Long id ,@RequestBody List<Long> alunoConquistaId) {
    SessionDTO usuario = loginService.retornaSessao(id);
      conquistaService.marcarComoVisualizada(usuario.id(), alunoConquistaId);
    return ResponseEntity.ok().build();
  }

  @GetMapping("/aluno/{alunoId}/estatisticas")
  public ResponseEntity<ConquistaService.ConquistaStats> getEstatisticas(
      @PathVariable Long alunoId) {
    ConquistaService.ConquistaStats stats = conquistaService.getEstatisticasConquistas(alunoId);
    return ResponseEntity.ok(stats);
  }

  @PostMapping
  public ResponseEntity<ConquistaDTO> criarConquista(@RequestBody Conquista conquista) {
    Conquista criada = conquistaService.criarConquista(conquista);
    return ResponseEntity.ok(new ConquistaDTO(criada));
  }
}

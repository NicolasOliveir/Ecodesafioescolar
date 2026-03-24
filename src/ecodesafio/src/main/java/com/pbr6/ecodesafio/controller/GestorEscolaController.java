package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.GestorEscolaDTO;
import com.pbr6.ecodesafio.service.GestorEscolaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gestores-escola")
@Tag(name = "Gestor de Escola", description = "API para gerenciamento de Gestores de Escola")
public class GestorEscolaController {

  @Autowired
  private GestorEscolaService gestorEscolaService;

  @PostMapping
  @Operation(summary = "Criar novo gestor de escola",
             description = "Cria um gestor de escola vinculado a uma instituição específica. O campo escola_id é obrigatório.")
  public ResponseEntity<GestorEscolaDTO> criar(@RequestBody GestorEscolaDTO gestorEscolaDTO) {
    GestorEscolaDTO novoGestor = gestorEscolaService.criar(gestorEscolaDTO);
    return ResponseEntity.status(HttpStatus.CREATED).body(novoGestor);
  }

  @GetMapping("/{id}")
  @Operation(summary = "Buscar gestor por ID")
  public ResponseEntity<GestorEscolaDTO> buscarPorId(@PathVariable Long id) {
    GestorEscolaDTO gestor = gestorEscolaService.buscarPorId(id);
    return ResponseEntity.ok(gestor);
  }

  @GetMapping
  @Operation(summary = "Listar todos os gestores de escola")
  public ResponseEntity<List<GestorEscolaDTO>> listarTodos() {
    List<GestorEscolaDTO> gestores = gestorEscolaService.listarTodos();
    return ResponseEntity.ok(gestores);
  }

  @GetMapping("/escola/{escolaId}")
  @Operation(summary = "Listar gestores por escola")
  public ResponseEntity<List<GestorEscolaDTO>> listarPorEscola(@PathVariable Long escolaId) {
    List<GestorEscolaDTO> gestores = gestorEscolaService.listarPorEscola(escolaId);
    return ResponseEntity.ok(gestores);
  }

  @GetMapping("/ativos")
  @Operation(summary = "Listar apenas gestores ativos")
  public ResponseEntity<List<GestorEscolaDTO>> listarAtivos() {
    List<GestorEscolaDTO> gestores = gestorEscolaService.listarAtivos();
    return ResponseEntity.ok(gestores);
  }

  @PutMapping("/{id}")
  @Operation(summary = "Atualizar gestor de escola")
  public ResponseEntity<GestorEscolaDTO> atualizar(
      @PathVariable Long id,
      @RequestBody GestorEscolaDTO gestorEscolaDTO) {
    GestorEscolaDTO gestorAtualizado = gestorEscolaService.atualizar(id, gestorEscolaDTO);
    return ResponseEntity.ok(gestorAtualizado);
  }

  @DeleteMapping("/{id}")
  @Operation(summary = "Deletar gestor de escola")
  public ResponseEntity<Void> deletar(@PathVariable Long id) {
    gestorEscolaService.deletar(id);
    return ResponseEntity.noContent().build();
  }

  @PatchMapping("/{id}/desativar")
  @Operation(summary = "Desativar gestor de escola")
  public ResponseEntity<GestorEscolaDTO> desativar(@PathVariable Long id) {
    GestorEscolaDTO gestor = gestorEscolaService.desativar(id);
    return ResponseEntity.ok(gestor);
  }

  @PatchMapping("/{id}/ativar")
  @Operation(summary = "Ativar gestor de escola")
  public ResponseEntity<GestorEscolaDTO> ativar(@PathVariable Long id) {
    GestorEscolaDTO gestor = gestorEscolaService.ativar(id);
    return ResponseEntity.ok(gestor);
  }

    @GetMapping("/escola-by-login/{idLogin}")
    @Operation(summary = "Buscar ID da escola pelo ID do login")
    @PreAuthorize("hasAnyAuthority('GESTOR_ESCOLA')")
    public ResponseEntity<Long> getEscolaIdByLoginId(@PathVariable Long idLogin) {
        Long escolaId = gestorEscolaService.getEscolaIdByLoginId(idLogin);
        return ResponseEntity.ok(escolaId);
    }

}


package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.AdministradorDTO;
import com.pbr6.ecodesafio.service.AdministradorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/administradores")
@Tag(name = "Administrador", description = "API para gerenciamento de administradores")
public class AdministradorController {

  @Autowired private AdministradorService administradorService;

  @PostMapping
  @Operation(summary = "Criar um novo administrador")
  public ResponseEntity<AdministradorDTO> criar(@RequestBody AdministradorDTO dto) {
    AdministradorDTO created = administradorService.criar(dto);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
  }

  @GetMapping("/{id}")
  @Operation(summary = "Buscar administrador por ID")
  public ResponseEntity<AdministradorDTO> buscarPorId(@PathVariable Long id) {
    AdministradorDTO administrador = administradorService.buscarPorId(id);
    return ResponseEntity.ok(administrador);
  }

  @GetMapping
  @Operation(summary = "Listar todos os administradores")
  public ResponseEntity<List<AdministradorDTO>> listarTodos() {
    List<AdministradorDTO> administradores = administradorService.listarTodos();
    return ResponseEntity.ok(administradores);
  }

  @GetMapping("/ativos")
  @Operation(summary = "Listar apenas administradores ativos")
  public ResponseEntity<List<AdministradorDTO>> listarAtivos() {
    List<AdministradorDTO> administradores = administradorService.listarAtivos();
    return ResponseEntity.ok(administradores);
  }

  @GetMapping("/escola/{escolaId}")
  @Operation(summary = "Listar administradores por escola")
  public ResponseEntity<List<AdministradorDTO>> listarPorEscola(@PathVariable Long escolaId) {
    List<AdministradorDTO> administradores = administradorService.listarPorEscola(escolaId);
    return ResponseEntity.ok(administradores);
  }

  @PutMapping("/{id}")
  @Operation(summary = "Atualizar um administrador")
  public ResponseEntity<AdministradorDTO> atualizar(
      @PathVariable Long id, @RequestBody AdministradorDTO dto) {
    AdministradorDTO updated = administradorService.atualizar(id, dto);
    return ResponseEntity.ok(updated);
  }

  @PatchMapping("/{id}/desativar")
  @Operation(summary = "Desativar um administrador")
  public ResponseEntity<Void> desativar(@PathVariable Long id) {
    administradorService.desativar(id);
    return ResponseEntity.noContent().build();
  }

  @PatchMapping("/{id}/ativar")
  @Operation(summary = "Ativar um administrador")
  public ResponseEntity<Void> ativar(@PathVariable Long id) {
    administradorService.ativar(id);
    return ResponseEntity.noContent().build();
  }

  @DeleteMapping("/{id}")
  @Operation(summary = "Deletar um administrador")
  public ResponseEntity<Void> deletar(@PathVariable Long id) {
    administradorService.deletar(id);
    return ResponseEntity.noContent().build();
  }
}




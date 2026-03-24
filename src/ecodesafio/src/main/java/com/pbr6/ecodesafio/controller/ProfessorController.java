package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.ProfessorDTO;
import com.pbr6.ecodesafio.service.ProfessorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/professores")
@Tag(name = "Professor", description = "API para gerenciamento de professores")
public class ProfessorController {

  @Autowired private ProfessorService professorService;

  @PostMapping
  @PreAuthorize("hasAnyAuthority('ADMINISTRADOR','GESTOR_ESCOLA')")
  @Operation(summary = "Criar um novo professor")
  public ResponseEntity<ProfessorDTO> criar(@RequestBody ProfessorDTO dto) {
    ProfessorDTO created = professorService.criar(dto);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
  }

  @GetMapping("/{id}")
  @Operation(summary = "Buscar professor por ID")
  public ResponseEntity<ProfessorDTO> buscarPorId(@PathVariable Long id) {
    ProfessorDTO professor = professorService.buscarPorId(id);
    return ResponseEntity.ok(professor);
  }

  @GetMapping
  @Operation(summary = "Listar todos os professores")
  public ResponseEntity<List<ProfessorDTO>> listarTodos() {
    List<ProfessorDTO> professores = professorService.listarTodos();
    return ResponseEntity.ok(professores);
  }

  @GetMapping("/ativos")
  @Operation(summary = "Listar apenas professores ativos")
  public ResponseEntity<List<ProfessorDTO>> listarAtivos() {
    List<ProfessorDTO> professores = professorService.listarAtivos();
    return ResponseEntity.ok(professores);
  }

  @GetMapping("/escola/{escolaId}")
  @Operation(summary = "Listar professores por escola")
  public ResponseEntity<List<ProfessorDTO>> listarPorEscola(@PathVariable Long escolaId) {
    List<ProfessorDTO> professores = professorService.listarPorEscola(escolaId);
    return ResponseEntity.ok(professores);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasAnyAuthority('ADMINISTRADOR','GESTOR_ESCOLA')")
  @Operation(summary = "Atualizar um professor")
  public ResponseEntity<ProfessorDTO> atualizar(
      @PathVariable Long id, @RequestBody ProfessorDTO dto) {
    ProfessorDTO updated = professorService.atualizar(id, dto);
    return ResponseEntity.ok(updated);
  }

  @PatchMapping("/{id}/desativar")
  @PreAuthorize("hasAnyAuthority('ADMINISTRADOR','GESTOR_ESCOLA')")
  @Operation(summary = "Desativar um professor")
  public ResponseEntity<Void> desativar(@PathVariable Long id) {
    professorService.desativar(id);
    return ResponseEntity.noContent().build();
  }

  @PatchMapping("/{id}/ativar")
  @PreAuthorize("hasAnyAuthority('ADMINISTRADOR','GESTOR_ESCOLA')")
  @Operation(summary = "Ativar um professor")
  public ResponseEntity<Void> ativar(@PathVariable Long id) {
    professorService.ativar(id);
    return ResponseEntity.noContent().build();
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasAnyAuthority('ADMINISTRADOR','GESTOR_ESCOLA')")
  @Operation(summary = "Deletar um professor")
  public ResponseEntity<Void> deletar(@PathVariable Long id) {
    professorService.deletar(id);
    return ResponseEntity.noContent().build();
  }
}


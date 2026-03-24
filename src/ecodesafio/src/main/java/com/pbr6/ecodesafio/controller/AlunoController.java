package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.AlunoDTO;
import com.pbr6.ecodesafio.service.AlunoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alunos")
@Tag(name = "Aluno", description = "API para gerenciamento de alunos")
public class AlunoController {

  @Autowired private AlunoService alunoService;

  @PostMapping
  @Operation(summary = "Criar um novo aluno")
  public ResponseEntity<AlunoDTO> criar(@RequestBody AlunoDTO dto) {
    AlunoDTO created = alunoService.criar(dto);
    return ResponseEntity.status(HttpStatus.CREATED).body(created);
  }

  @GetMapping("/pontos/{id}")
  public ResponseEntity<Long> getPontos(@PathVariable Long id) {
      Long pontos = alunoService.getPontos(id);
      return ResponseEntity.ok(pontos);
  }

  @GetMapping("/{id}")
  @Operation(summary = "Buscar aluno por ID")
  public ResponseEntity<AlunoDTO> buscarPorId(@PathVariable Long id) {
    AlunoDTO aluno = alunoService.buscarPorId(id);
    return ResponseEntity.ok(aluno);
  }

  @GetMapping
  @Operation(summary = "Listar todos os alunos")
  public ResponseEntity<List<AlunoDTO>> listarTodos() {
    List<AlunoDTO> alunos = alunoService.listarTodos();
    return ResponseEntity.ok(alunos);
  }

  @GetMapping("/turma/{turmaId}")
  @Operation(summary = "Listar alunos por turma")
  public ResponseEntity<List<AlunoDTO>> listarPorTurma(@PathVariable Long turmaId) {
    List<AlunoDTO> alunos = alunoService.listarPorTurma(turmaId);
    return ResponseEntity.ok(alunos);
  }

  @GetMapping("/escola/{escolaId}")
  @Operation(summary = "Listar alunos por escola")
  public ResponseEntity<List<AlunoDTO>> listarPorEscola(@PathVariable Long escolaId) {
    List<AlunoDTO> alunos = alunoService.listarPorEscola(escolaId);
    return ResponseEntity.ok(alunos);
  }

  @PutMapping("/{id}")
  @Operation(summary = "Atualizar um aluno")
  public ResponseEntity<AlunoDTO> atualizar(
      @PathVariable Long id, @RequestBody AlunoDTO dto) {
    AlunoDTO updated = alunoService.atualizar(id, dto);
    return ResponseEntity.ok(updated);
  }

  @DeleteMapping("/{id}")
  @Operation(summary = "Deletar um aluno")
  public ResponseEntity<Void> deletar(@PathVariable Long id) {
    alunoService.deletar(id);
    return ResponseEntity.noContent().build();
  }
}




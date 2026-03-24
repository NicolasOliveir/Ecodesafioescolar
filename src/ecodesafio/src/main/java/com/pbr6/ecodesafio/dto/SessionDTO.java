package com.pbr6.ecodesafio.dto;

import com.pbr6.ecodesafio.model.*;
import lombok.Builder;
import org.jetbrains.annotations.NotNull;

import java.util.List;

@Builder
public record SessionDTO(Long id, String nome, String email, String role, Long pontos, List<Long> turmas) {

  public SessionDTO(Aluno aluno) {
    this(
        aluno.getId_usuario(),
        aluno.getNome(),
        aluno.getEmail(),
        aluno.getPerfil(),
        aluno.getPontosTotais(),
        List.of(aluno.getTurma().getId_turma()));
  }

  public SessionDTO(Professor professor) {
    this(
        professor.getId_usuario(),
        professor.getNome(),
        professor.getEmail(),
        professor.getPerfil(),
        null,
        professor.getTurmas().stream().map(Turma::getId_turma).toList());
  }

  public SessionDTO(Administrador administrador) {
    this(
        administrador.getId_usuario(),
        administrador.getNome(),
        administrador.getEmail(),
        administrador.getPerfil(),
        null,
        List.of());
  }

    public SessionDTO(@NotNull GestorEscola gestorEscola) {
      this(
              gestorEscola.getId_usuario(),
              gestorEscola.getNome(),
              gestorEscola.getEmail(),
              gestorEscola.getPerfil(),
              null,
              gestorEscola.getEscola().getTurma().stream().map(Turma::getId_turma).toList()
      );
    }
}

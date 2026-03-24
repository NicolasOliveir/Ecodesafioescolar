package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.model.*;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

/**
 * DTO genérico para Usuario (classe abstrata base)
 * Para casos específicos, use AlunoDTO ou ProfessorDTO
 */
@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class UsuarioDTO {

  @JsonProperty(value = "id_usuario", access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Identificador do Usuario gerado pelo sistema",
      example = "1",
      accessMode = Schema.AccessMode.READ_ONLY)
  private Long id_usuario;

  private String nome;
  private String email;
  private String perfil; // "ALUNO" ou "PROFESSOR"
  private Boolean ativo;
  private Instant data_nascimento;
  private Instant criado_em;
  private Instant atualizado_em;
  private Long escola_id;

  public UsuarioDTO(Usuario usuario) {
    this.id_usuario = usuario.getId_usuario();
    this.nome = usuario.getNome();
    this.email = usuario.getEmail();
    this.perfil = usuario.getPerfil();
    this.data_nascimento = usuario.getData_nascimento();
    this.ativo = usuario.getAtivo();
    this.criado_em = usuario.getCriado_em();
    this.atualizado_em = usuario.getAtualizado_em();

    if (usuario.getEscola() != null) {
      this.escola_id = usuario.getEscola().getCodigo_escola();
    }
  }

    public UsuarioDTO(AlunoDTO aluno) {
      this.nome = aluno.getNome();
      this.email = aluno.getEmail();
      this.perfil = aluno.getPerfil();
      this.ativo = aluno.getAtivo();
      this.data_nascimento = aluno.getData_nascimento();
      this.criado_em = aluno.getCriado_em();
      this.atualizado_em = aluno.getAtualizado_em();
      this.escola_id = aluno.getEscola_id();
      this.id_usuario = aluno.getId_usuario();
    }

    public UsuarioDTO(ProfessorDTO professor) {
        this.nome = professor.getNome();
        this.email = professor.getEmail();
        this.perfil = professor.getPerfil();
        this.ativo = professor.getAtivo();
        this.data_nascimento = professor.getData_nascimento();
        this.criado_em = professor.getCriado_em();
        this.atualizado_em = professor.getAtualizado_em();
        this.escola_id = professor.getEscola_id();
        this.id_usuario = professor.getId_usuario();
    }
}

package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.model.Aluno;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class AlunoDTO {

  @JsonProperty(value = "id_usuario", access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Identificador do Aluno gerado pelo sistema",
      example = "1",
      accessMode = Schema.AccessMode.READ_ONLY)
  private Long id_usuario;

  private String nome;
  private String email;
  private String perfil;
  private Boolean ativo;
  private Instant data_nascimento;
  private Long pontosTotais;
  private Instant criado_em;
  private Instant atualizado_em;

  private Long turma_id;
  private Long escola_id;
  private Long biblioteca_verde_id;

  private String senhaProvisoria;

  public AlunoDTO(Aluno aluno) {
    this.id_usuario = aluno.getId_usuario();
    this.nome = aluno.getNome();
    this.email = aluno.getEmail();
    this.perfil = aluno.getPerfil();
    this.ativo = aluno.getAtivo();
    this.data_nascimento = aluno.getData_nascimento();
    this.pontosTotais = aluno.getPontosTotais();
    this.criado_em = aluno.getCriado_em();
    this.atualizado_em = aluno.getAtualizado_em();

    if (aluno.getTurma() != null) {
      this.turma_id = aluno.getTurma().getId_turma();
    }
    if (aluno.getEscola() != null) {
      this.escola_id = aluno.getEscola().getCodigo_escola();
    }
    if (aluno.getBiblioteca_verde() != null) {
      this.biblioteca_verde_id = aluno.getBiblioteca_verde().getId_biblioteca_verde();
    }
  }

  public AlunoDTO(Aluno aluno, String senha) {
    this.id_usuario = aluno.getId_usuario();
    this.nome = aluno.getNome();
    this.email = aluno.getEmail();
    this.perfil = aluno.getPerfil();
    this.ativo = aluno.getAtivo();
    this.data_nascimento = aluno.getData_nascimento();
    this.pontosTotais = aluno.getPontosTotais();
    this.criado_em = aluno.getCriado_em();
    this.atualizado_em = aluno.getAtualizado_em();
    this.senhaProvisoria = senha;

    if (aluno.getTurma() != null) {
      this.turma_id = aluno.getTurma().getId_turma();
    }
    if (aluno.getEscola() != null) {
      this.escola_id = aluno.getEscola().getCodigo_escola();
    }
    if (aluno.getBiblioteca_verde() != null) {
      this.biblioteca_verde_id = aluno.getBiblioteca_verde().getId_biblioteca_verde();
    }
  }

  public AlunoDTO(UsuarioUpdateDTO dto) {
    this.nome = dto.getNome();
    this.email = dto.getEmail();
    this.data_nascimento = dto.getData_nascimento();
    this.perfil = dto.getPerfil();
    this.escola_id = dto.getEscola_id();
    this.turma_id = dto.getTurma_id();
  }
}

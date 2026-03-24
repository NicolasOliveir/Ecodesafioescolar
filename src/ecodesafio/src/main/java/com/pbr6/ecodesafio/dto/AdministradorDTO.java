package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.model.Administrador;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class AdministradorDTO {

  @JsonProperty(value = "id_usuario", access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Identificador do Administrador gerado pelo sistema",
      example = "1",
      accessMode = Schema.AccessMode.READ_ONLY)
  private Long id_usuario;

  private String nome;
  private String email;
  private String perfil;
  private Boolean ativo;
  private Instant data_nascimento;
  private Instant criado_em;
  private Instant atualizado_em;

  private Long escola_id;
  private Long biblioteca_verde_id;

  @JsonProperty(access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Senha provisória gerada no momento da criação",
      accessMode = Schema.AccessMode.READ_ONLY)
  private String senhaProvisoria;

  public AdministradorDTO(Administrador administrador) {
    this.id_usuario = administrador.getId_usuario();
    this.nome = administrador.getNome();
    this.email = administrador.getEmail();
    this.perfil = administrador.getPerfil();
    this.ativo = administrador.getAtivo();
    this.data_nascimento = administrador.getData_nascimento();
    this.criado_em = administrador.getCriado_em();
    this.atualizado_em = administrador.getAtualizado_em();

    if (administrador.getEscola() != null) {
      this.escola_id = administrador.getEscola().getCodigo_escola();
    }
    if (administrador.getBiblioteca_verde() != null) {
      this.biblioteca_verde_id = administrador.getBiblioteca_verde().getId_biblioteca_verde();
    }
  }

  public AdministradorDTO(Administrador administrador, String senhaProvisoria) {
    this(administrador);
    this.senhaProvisoria = senhaProvisoria;
  }
}


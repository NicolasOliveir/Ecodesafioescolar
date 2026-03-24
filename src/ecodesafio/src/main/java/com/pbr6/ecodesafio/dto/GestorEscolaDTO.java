package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.model.GestorEscola;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

/**
 * DTO para transferência de dados do GestorEscola
 */
@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class GestorEscolaDTO {

  @JsonProperty(value = "id_usuario", access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Identificador do Gestor de Escola gerado pelo sistema",
      example = "1",
      accessMode = Schema.AccessMode.READ_ONLY)
  private Long id_usuario;

  @Schema(description = "Nome completo do gestor", example = "Maria Silva")
  private String nome;

  @Schema(description = "Email do gestor (usado para login)", example = "maria.silva@escola.com")
  private String email;

  @Schema(description = "Perfil do gestor na plataforma", example = "GESTOR_ESCOLA")
  private String perfil;

  @Schema(description = "Indica se o gestor está ativo no sistema", example = "true")
  private Boolean ativo;

  @Schema(description = "Data de nascimento do gestor", example = "1980-05-15T00:00:00Z")
  private Instant data_nascimento;

  @JsonProperty(access = JsonProperty.Access.READ_ONLY)
  @Schema(description = "Data de criação do registro", accessMode = Schema.AccessMode.READ_ONLY)
  private Instant criado_em;

  @JsonProperty(access = JsonProperty.Access.READ_ONLY)
  @Schema(description = "Data da última atualização", accessMode = Schema.AccessMode.READ_ONLY)
  private Instant atualizado_em;

  @Schema(description = "ID da escola à qual o gestor pertence (obrigatório)", example = "1", required = true)
  private Long escola_id;

  @JsonProperty(access = JsonProperty.Access.READ_ONLY)
  @Schema(description = "Nome da escola", accessMode = Schema.AccessMode.READ_ONLY)
  private String escola_nome;

  @JsonProperty(access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Senha provisória gerada no momento da criação",
      accessMode = Schema.AccessMode.READ_ONLY)
  private String senhaProvisoria;

  /**
   * Construtor que cria um DTO a partir de uma entidade GestorEscola
   */
  public GestorEscolaDTO(GestorEscola gestorEscola) {
    this.id_usuario = gestorEscola.getId_usuario();
    this.nome = gestorEscola.getNome();
    this.email = gestorEscola.getEmail();
    this.perfil = gestorEscola.getPerfil();
    this.ativo = gestorEscola.getAtivo();
    this.data_nascimento = gestorEscola.getData_nascimento();
    this.criado_em = gestorEscola.getCriado_em();
    this.atualizado_em = gestorEscola.getAtualizado_em();

    if (gestorEscola.getEscola() != null) {
      this.escola_id = gestorEscola.getEscola().getCodigo_escola();
      this.escola_nome = gestorEscola.getEscola().getNome();
    }
  }

  /**
   * Construtor que inclui a senha provisória (usado na criação)
   */
  public GestorEscolaDTO(GestorEscola gestorEscola, String senhaProvisoria) {
    this(gestorEscola);
    this.senhaProvisoria = senhaProvisoria;
  }
}


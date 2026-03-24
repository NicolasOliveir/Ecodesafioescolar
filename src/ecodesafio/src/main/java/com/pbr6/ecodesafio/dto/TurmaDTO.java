package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.model.*;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class TurmaDTO {

  @JsonProperty(value = "id_turma", access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Identificador da turma gerado pelo sistema",
      accessMode = Schema.AccessMode.READ_ONLY)
  private Long id_turma;

  private String nome;
  private String serie;
  private Integer ano_letivo;
  private Long id_Escola;
  private Long professor_id;
  @JsonProperty(value = "criado_em", access = JsonProperty.Access.READ_ONLY)
  @Schema(
          description = "Data de criacao da turma gerado pelo sistema",
          accessMode = Schema.AccessMode.READ_ONLY)
  private Instant criado_em;
  @JsonProperty(value = "atualizado_em", access = JsonProperty.Access.READ_ONLY)
  @Schema(
          description = "Data de atualizacao da turma gerado pelo sistema",
          accessMode = Schema.AccessMode.READ_ONLY)
  private Instant atualizado_em;

  private List<Long> id_alunos;
  private List<Long> id_quizzes;
  private List<Long> id_desafios;

  private String codigo_turma;

  public TurmaDTO(Turma turma) {
    this.id_turma = turma.getId_turma();
    this.nome = turma.getNome();
    this.serie = turma.getSerie();
    this.ano_letivo = turma.getAno_letivo();
    this.codigo_turma = turma.getCodigo_turma();

    this.id_Escola = turma.getEscola().getCodigo_escola();
    if (turma.getProfessor() != null) {
      this.professor_id = turma.getProfessor().getId_usuario();
    }
    this.criado_em = turma.getCriado_em();
    this.atualizado_em = turma.getAtualizado_em();
  }
}

package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.model.Professor;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class ProfessorDTO {

  @JsonProperty(value = "id_usuario", access = JsonProperty.Access.READ_ONLY)
  @Schema(
      description = "Identificador do Professor gerado pelo sistema",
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

  private String senhaProvisoria;

  private Long escola_id;
  private List<Long> turmas_ids;

  public ProfessorDTO(Professor professor) {
    this.id_usuario = professor.getId_usuario();
    this.nome = professor.getNome();
    this.email = professor.getEmail();
    this.perfil = professor.getPerfil();
    this.ativo = professor.getAtivo();
    this.data_nascimento = professor.getData_nascimento();
    this.criado_em = professor.getCriado_em();
    this.atualizado_em = professor.getAtualizado_em();

    if (professor.getEscola() != null) {
      this.escola_id = professor.getEscola().getCodigo_escola();
    }
    if (professor.getTurmas() != null) {
      this.turmas_ids =
          professor.getTurmas().stream()
              .map(turma -> turma.getId_turma())
              .collect(Collectors.toList());
    }
  }

  public ProfessorDTO(Professor professor, String senhaProvisoria) {
      this.id_usuario = professor.getId_usuario();
      this.nome = professor.getNome();
      this.email = professor.getEmail();
      this.perfil = professor.getPerfil();
      this.ativo = professor.getAtivo();
      this.data_nascimento = professor.getData_nascimento();
      this.criado_em = professor.getCriado_em();
      this.atualizado_em = professor.getAtualizado_em();
      this.senhaProvisoria = senhaProvisoria;

      if (professor.getEscola() != null) {
          this.escola_id = professor.getEscola().getCodigo_escola();
      }
      if (professor.getTurmas() != null) {
          this.turmas_ids =
                  professor.getTurmas().stream()
                          .map(turma -> turma.getId_turma())
                          .collect(Collectors.toList());
      }
  }

    public ProfessorDTO(UsuarioUpdateDTO dto) {
        this.nome = dto.getNome();
        this.email = dto.getEmail();
        this.data_nascimento = dto.getData_nascimento();
        this.perfil = dto.getPerfil();
        this.escola_id = dto.getEscola_id();
        this.turmas_ids = dto.getTurmas_ids();
    }
}

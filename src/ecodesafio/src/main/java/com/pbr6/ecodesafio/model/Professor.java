package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.ProfessorDTO;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@DiscriminatorValue("PROFESSOR")
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
public class Professor extends Usuario {
  @OneToMany(mappedBy = "professor")
  private List<Turma> turmas;

  public Professor(ProfessorDTO professorDTO, Escola escola) {
    this.setNome(professorDTO.getNome());
    this.setEmail(professorDTO.getEmail());
    this.setPerfil("PROFESSOR");
    this.setAtivo(professorDTO.getAtivo() != null ? professorDTO.getAtivo() : true);
    this.setData_nascimento(professorDTO.getData_nascimento());
    this.setCriado_em(Instant.now());
    this.setAtualizado_em(Instant.now());
    this.setEscola(escola);
    this.setQuizzes(new ArrayList<>());
    this.setDesafios(new ArrayList<>());

    this.turmas = new ArrayList<>();
  }

  public void atualizar(ProfessorDTO professorDTO) {
    if (professorDTO.getNome() != null) this.setNome(professorDTO.getNome());
    if (professorDTO.getEmail() != null) this.setEmail(professorDTO.getEmail());
    if (professorDTO.getAtivo() != null) this.setAtivo(professorDTO.getAtivo());
    if (professorDTO.getData_nascimento() != null)
      this.setData_nascimento(professorDTO.getData_nascimento());
    this.setAtualizado_em(Instant.now());
  }
}

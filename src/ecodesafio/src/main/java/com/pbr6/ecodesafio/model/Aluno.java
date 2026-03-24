package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.AlunoDTO;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@DiscriminatorValue("ALUNO")
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
public class Aluno extends Usuario {
  private Long pontosTotais;

  @ManyToOne
  @JoinColumn(name = "turma_id", referencedColumnName = "id_turma")
  private Turma turma;

  @OneToMany(mappedBy = "usuario")
  private List<Usuario_conquista> conquistas;

  public Aluno(AlunoDTO alunoDTO, Turma turma, Escola escola) {
    this.setNome(alunoDTO.getNome());
    this.setEmail(alunoDTO.getEmail());
    this.setPerfil("ALUNO");
    this.setAtivo(alunoDTO.getAtivo() != null ? alunoDTO.getAtivo() : true);
    this.setData_nascimento(alunoDTO.getData_nascimento());
    this.setCriado_em(Instant.now());
    this.setAtualizado_em(Instant.now());
    this.setEscola(escola);
    this.setQuizzes(new ArrayList<>());
    this.setDesafios(new ArrayList<>());

    this.pontosTotais = 0L;
    this.turma = turma;
    this.conquistas = new ArrayList<>();
  }

  public void atualizar(AlunoDTO alunoDTO) {
    if (alunoDTO.getNome() != null) this.setNome(alunoDTO.getNome());
    if (alunoDTO.getEmail() != null) this.setEmail(alunoDTO.getEmail());
    if (alunoDTO.getAtivo() != null) this.setAtivo(alunoDTO.getAtivo());
    if (alunoDTO.getData_nascimento() != null)
      this.setData_nascimento(alunoDTO.getData_nascimento());
    this.setAtualizado_em(Instant.now());
  }
}

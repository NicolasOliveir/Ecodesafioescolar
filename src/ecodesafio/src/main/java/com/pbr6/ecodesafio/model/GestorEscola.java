package com.pbr6.ecodesafio.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.ArrayList;

@Entity
@DiscriminatorValue("GESTOR_ESCOLA")
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
public class GestorEscola extends Usuario {

  public GestorEscola(String nome, String email, Boolean ativo, Instant dataNascimento, Escola escola) {
    if (escola == null) {
      throw new IllegalArgumentException("Escola é obrigatória para criar um Gestor de Escola");
    }

    this.setNome(nome);
    this.setEmail(email);
    this.setPerfil("GESTOR_ESCOLA");
    this.setAtivo(ativo != null ? ativo : true);
    this.setData_nascimento(dataNascimento);
    this.setCriado_em(Instant.now());
    this.setAtualizado_em(Instant.now());
    this.setEscola(escola);
    this.setQuizzes(new ArrayList<>());
    this.setDesafios(new ArrayList<>());
  }

  public void atualizar(String nome, String email, Boolean ativo, Instant dataNascimento) {
    if (nome != null) this.setNome(nome);
    if (email != null) this.setEmail(email);
    if (ativo != null) this.setAtivo(ativo);
    if (dataNascimento != null) this.setData_nascimento(dataNascimento);
    this.setAtualizado_em(Instant.now());
  }
}


package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.AdministradorDTO;
import jakarta.persistence.*;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.ArrayList;
import java.util.Optional;

@Entity
@DiscriminatorValue("ADMINISTRADOR")
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
public class Administrador extends Usuario {

  public Administrador(AdministradorDTO administradorDTO, Optional<Escola> escola) {
    this.setNome(administradorDTO.getNome());
    this.setEmail(administradorDTO.getEmail());
    this.setPerfil("ADMINISTRADOR");
    this.setAtivo(administradorDTO.getAtivo() != null ? administradorDTO.getAtivo() : true);
    this.setData_nascimento(administradorDTO.getData_nascimento());
    this.setCriado_em(Instant.now());
    this.setAtualizado_em(Instant.now());
    if (escola != null && escola.isPresent()){
        this.setEscola(escola.get());
    }else this.setEscola(null);
    this.setQuizzes(new ArrayList<>());
    this.setDesafios(new ArrayList<>());
  }

  public void atualizar(AdministradorDTO administradorDTO) {
    if (administradorDTO.getNome() != null) this.setNome(administradorDTO.getNome());
    if (administradorDTO.getEmail() != null) this.setEmail(administradorDTO.getEmail());
    if (administradorDTO.getAtivo() != null) this.setAtivo(administradorDTO.getAtivo());
    if (administradorDTO.getData_nascimento() != null)
      this.setData_nascimento(administradorDTO.getData_nascimento());
    this.setAtualizado_em(Instant.now());
  }
}


package com.pbr6.ecodesafio.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "Usuario_conquista")
@NoArgsConstructor
@Data
public class Usuario_conquista {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(nullable = false)
  private Long id_usuario_conquista;

  @ManyToOne private Usuario usuario;

  @ManyToOne private Conquista conquista;

  private Instant criado_em;

  public Usuario_conquista(Usuario usuario, Conquista conquista) {
    this.usuario = usuario;
    this.conquista = conquista;
    this.criado_em = Instant.now();
  }
}

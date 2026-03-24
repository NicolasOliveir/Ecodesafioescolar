package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.BibliotecaVerdeDTO;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "Biblioteca_verde")
@NoArgsConstructor
@Data
public class Biblioteca_verde {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(nullable = false)
  private Long id_biblioteca_verde;

  @OneToOne private Escola escola;

  @Column(length = 500)
  private String titulo;

  @OneToMany(mappedBy = "biblioteca_verde")
  private List<Usuario> usuarios;

  @Column(length = 2000)
  private String descricao;

  @Column(name = "tipo_conteudo", length = 50)
  private String tipo_conteudo;

  @Column(length = 1000)
  private String url_conteudo;

  @Column(length = 500)
  private String tags;
  private Boolean publico;
  private Instant criado_em;
  private Instant atualizado_em;

  public Biblioteca_verde(BibliotecaVerdeDTO bibliotecaDTO) {
//    this.id_escola = bibliotecaDTO.getId_escola();
    this.titulo = bibliotecaDTO.getTitulo();
    this.descricao = bibliotecaDTO.getDescricao();
    this.tipo_conteudo = bibliotecaDTO.getTipo_conteudo();
    this.url_conteudo = bibliotecaDTO.getUrl_conteudo();
    this.tags = bibliotecaDTO.getTags();
    this.publico = bibliotecaDTO.getPublico();
    this.criado_em = Instant.now();
    this.atualizado_em = Instant.now();
  }
}

package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.EscolaDTO;
import com.pbr6.ecodesafio.dto.EscolaUpdateDTO;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "escolas")
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Escola {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long codigo_escola;

  private String nome;
  private String cnpj;
  private String endereco;
  private String telefone;
  private Instant criado_em;
  private Instant atualizado_em;

  @OneToMany(mappedBy = "escola")
  private List<Turma> turma;

  @OneToMany(mappedBy = "escola")
  private List<Usuario> usuario;

  public Escola(EscolaDTO escolaDTO) {
    this.codigo_escola = escolaDTO.getCodigo_escola();
    this.nome = escolaDTO.getNome();
    this.cnpj = escolaDTO.getCnpj();
    this.endereco = escolaDTO.getEndereco();
    this.telefone = escolaDTO.getTelefone();
    this.criado_em = Instant.now();
    this.atualizado_em = Instant.now();
  }

  public void atualizar(EscolaUpdateDTO escolaDTO) {
    if (escolaDTO.getNome() != null) this.nome = escolaDTO.getNome();
    if (escolaDTO.getCnpj() != null) this.cnpj = escolaDTO.getCnpj();
    if (escolaDTO.getEndereco() != null) this.endereco = escolaDTO.getEndereco();
    if (escolaDTO.getTelefone() != null) this.telefone = escolaDTO.getTelefone();
    this.atualizado_em = Instant.now();
  }
}

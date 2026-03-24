package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.DesafioDTO;
import jakarta.persistence.*;
import java.time.Instant;
import java.util.List;

import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "desafios")
@Data
@NoArgsConstructor
public class Desafio {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 500)
    private String titulo;

    @Column(length = 2000)
    private String descricao;

    @Column(length = 2000)
    private String instrucoes;

    private String status;
    private Long pontos;
    private Boolean criadoPorIa;
    private Instant dataInicio;
    private Instant dataFim;
    private Instant criado_em;
    private Instant atualizado_em;
    private String tipo_evidencia;

    @ManyToMany
    @JoinTable(
        name = "desafio_turma",
        joinColumns = @JoinColumn(name = "desafio_id"),
        inverseJoinColumns = @JoinColumn(name = "turma_id")
    )
    private List<Turma> turmas;

    @ManyToMany(mappedBy = "desafios")
    private List<Usuario> usuarios;

    @OneToMany(mappedBy = "desafio", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<SubmissaoDesafio> submissoes;

    public Desafio(DesafioDTO desafioDTO) {
        this.titulo = desafioDTO.getTitulo();
        this.descricao = desafioDTO.getDescricao();
        this.pontos = desafioDTO.getPontos();
        this.instrucoes = desafioDTO.getInstrucoes();
        this.status = desafioDTO.getStatus();
        this.criadoPorIa = desafioDTO.getCriadoPorIa();
        this.tipo_evidencia = desafioDTO.getTipo_evidencia();
        this.criado_em = desafioDTO.getCriado_em();
        this.atualizado_em = desafioDTO.getAtualizado_em();
        this.dataInicio = desafioDTO.getDataInicio();
        this.dataFim = desafioDTO.getDataFim();
    }

    public void atualizaDesafio(DesafioDTO desafio){
        if ( desafio.getTitulo() != null ) this.titulo = desafio.getTitulo();
        if ( desafio.getDescricao() != null ) this.descricao = desafio.getDescricao();
        if ( desafio.getPontos() != null ) this.pontos = desafio.getPontos();
        if ( desafio.getInstrucoes() != null ) this.instrucoes = desafio.getInstrucoes();
        if ( desafio.getStatus() != null ) this.status = desafio.getStatus();
        if ( desafio.getCriadoPorIa() != null ) this.criadoPorIa = desafio.getCriadoPorIa();
        if ( desafio.getTipo_evidencia() != null ) this.tipo_evidencia = desafio.getTipo_evidencia();
        if ( desafio.getCriado_em() != null ) this.criado_em = desafio.getCriado_em();
        if ( desafio.getAtualizado_em() != null ) this.atualizado_em = desafio.getAtualizado_em();
        if ( desafio.getDataInicio() != null ) this.dataInicio = desafio.getDataInicio();
        if ( desafio.getDataFim() != null ) this.dataFim = desafio.getDataFim();
    }
}

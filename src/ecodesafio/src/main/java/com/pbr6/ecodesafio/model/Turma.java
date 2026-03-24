package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.TurmaDTO;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "turmas")
@Data
@NoArgsConstructor
public class Turma {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_turma;

    private String nome;
    private String serie;
    private Integer ano_letivo;
    private String codigo_turma;

    private Instant criado_em;
    private Instant atualizado_em;

    @ManyToOne
    private Professor professor;

    @OneToMany(mappedBy = "turma")
    private List<Aluno> usuarios;

    @ManyToMany(mappedBy = "turmas")
    private List<Quiz> quizzes;

    @ManyToMany(mappedBy = "turmas")
    private List<Desafio> desafios;

    @ManyToOne(fetch = FetchType.LAZY)
    private Escola escola;

    public Turma(TurmaDTO turmaDTO, Escola escola, Professor professor) {
        this.nome = turmaDTO.getNome();
        this.serie = turmaDTO.getSerie();
        this.ano_letivo = turmaDTO.getAno_letivo();
        this.codigo_turma = turmaDTO.getCodigo_turma();
        this.escola = escola;
        this.professor = professor;

        this.criado_em = Instant.now();
        this.atualizado_em = Instant.now();
        this.usuarios = List.of();
        this.quizzes = List.of();
        this.desafios = List.of();
    }

    public void atualizar(TurmaDTO turmaDTO) {
        if (turmaDTO.getNome() != null) this.nome = turmaDTO.getNome();
        if (turmaDTO.getSerie() != null) this.serie = turmaDTO.getSerie();
        if (turmaDTO.getAno_letivo() != null) this.ano_letivo = turmaDTO.getAno_letivo();
        if (turmaDTO.getCodigo_turma() != null) this.codigo_turma = turmaDTO.getCodigo_turma();

        this.atualizado_em = Instant.now();
    }   
}

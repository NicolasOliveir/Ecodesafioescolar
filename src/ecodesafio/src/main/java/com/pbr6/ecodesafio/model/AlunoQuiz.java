package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.enums.StatusQuiz;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "aluno_quiz")
@Data
@NoArgsConstructor
public class AlunoQuiz {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_aluno_quiz")
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_usuario", nullable = false)
    private Usuario aluno;

    @ManyToOne
    @JoinColumn(name = "id_quiz", nullable = false)
    private Quiz quiz;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StatusQuiz status;

    @Column(name = "data_alocacao")
    private Instant dataAlocacao;

    @Column(name = "data_inicio")
    private Instant dataInicio;

    @Column(name = "data_conclusao")
    private Instant dataConclusao;

    @Column(name = "pontuacao")
    private Long pontuacao;

    @Column(name = "tentativas")
    private Long tentativas;

    public AlunoQuiz(Usuario aluno, Quiz quiz, StatusQuiz status) {
        this.aluno = aluno;
        this.quiz = quiz;
        this.status = status;
        this.dataAlocacao = Instant.now();
        this.tentativas = 0L;
    }
}


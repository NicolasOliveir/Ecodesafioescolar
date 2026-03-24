package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.QuizDTO;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "quizzes")
@NoArgsConstructor
@Data
public class Quiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_quiz;

    @Column(length = 500)
    private String titulo;

    @Column(length = 2000)
    private String descricao;

    private Long pontos;
    private Instant data_limite;
    private Instant data_inicio;
    private Instant data_fim;
    private Boolean criado_por_ia;
    private String status;

    private Instant criado_em;
    private Instant atualizado_em;

    @ManyToMany
    @JoinTable(
        name = "quiz_usuario",
        joinColumns = @JoinColumn(name = "quiz_id"),
        inverseJoinColumns = @JoinColumn(name = "usuario_id")
    )
    private List<Usuario> usuarios;

    @ManyToMany
    @JoinTable(
        name = "quiz_turma",
        joinColumns = @JoinColumn(name = "quiz_id"),
        inverseJoinColumns = @JoinColumn(name = "turma_id")
    )
    private List<Turma> turmas;

    @OneToMany(mappedBy = "quiz", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PerguntaQuiz> perguntasQuiz;

    @OneToMany(mappedBy = "quiz")
    private List<RespostaQuiz> respostaQuiz;

    public Quiz(QuizDTO quizDTO) {
        this.titulo = quizDTO.getTitulo();
        this.descricao = quizDTO.getDescricao();
        this.data_limite = quizDTO.getData_limite();
        this.pontos = quizDTO.getPontos();
        this.data_inicio = quizDTO.getData_inicio();
        this.data_fim = quizDTO.getData_fim();
        this.criado_por_ia = quizDTO.getCriado_por_ia();
        this.status = quizDTO.getStatus();

        this.atualizado_em = Instant.now();
    }

    public void atualizar(QuizDTO quizDTO) {
       if (quizDTO.getTitulo() != null) this.titulo = quizDTO.getTitulo();
       if (quizDTO.getDescricao() != null) this.descricao = quizDTO.getDescricao();
       if (quizDTO.getData_limite() != null) this.data_limite = quizDTO.getData_limite();
       if (quizDTO.getPontos() != 0) this.pontos = quizDTO.getPontos();
       if (quizDTO.getData_inicio() != null) this.data_inicio = quizDTO.getData_inicio();
       if (quizDTO.getData_fim() != null) this.data_fim = quizDTO.getData_fim();
       if (quizDTO.getCriado_por_ia() != null) this.criado_por_ia = quizDTO.getCriado_por_ia();
       if (quizDTO.getStatus() != null) this.status = quizDTO.getStatus();

       this.atualizado_em = Instant.now();
    }
}

package com.pbr6.ecodesafio.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

import com.pbr6.ecodesafio.dto.PerguntaQuizDTO;

@Entity
@Table(name = "pergunta_quiz")
@Data
@NoArgsConstructor
public class PerguntaQuiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_pergunta_quiz;

    @Column(length = 1000)
    private String enunciado;

    private String tipo;
    private int ordem;

    private Instant created_at;

    @OneToMany(mappedBy = "perguntaQuiz", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<AlternativaQuiz> alternativasQuiz;

    @ManyToOne
    @JoinColumn(name = "quiz_id")
    private Quiz quiz;

    public PerguntaQuiz(PerguntaQuizDTO perguntaQuizDTO) {
        this.enunciado = perguntaQuizDTO.getEnunciado();
        this.tipo = perguntaQuizDTO.getTipo();
        this.ordem = perguntaQuizDTO.getOrdem();
        this.created_at = Instant.now();
    }

    public void atualizar(PerguntaQuizDTO perguntaQuizDTO) {
        if (perguntaQuizDTO.getEnunciado() != null) this.enunciado = perguntaQuizDTO.getEnunciado();
        if (perguntaQuizDTO.getTipo() != null) this.tipo = perguntaQuizDTO.getTipo();
        if (perguntaQuizDTO.getOrdem() != 0) this.ordem = perguntaQuizDTO.getOrdem();
    }

    // Métodos auxiliares
    public Long getId() {
        return this.id_pergunta_quiz;
    }

    public String getTexto() {
        return this.enunciado;
    }
}

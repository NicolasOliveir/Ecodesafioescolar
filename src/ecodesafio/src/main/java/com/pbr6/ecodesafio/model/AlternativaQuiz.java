package com.pbr6.ecodesafio.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

import com.pbr6.ecodesafio.dto.AlternativaQuizDTO;

@Entity
@Table(name = "alternativa_quiz")
@Data
@NoArgsConstructor
public class AlternativaQuiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_alternativa_quiz;

    @Column(length = 1000)
    private String textoString;

    private Boolean correta;
    private Integer ordem;
    private Instant created_at;

    @ManyToOne
    @JoinColumn(name = "pergunta_quiz_id")
    private PerguntaQuiz perguntaQuiz;


    public AlternativaQuiz(AlternativaQuizDTO alternativaQuizDTO) {
        this.textoString = alternativaQuizDTO.getTexto();
        this.correta = alternativaQuizDTO.getCorreta();
        this.ordem = alternativaQuizDTO.getOrdem();
        this.created_at = Instant.now();
    }

    public void atualizar(AlternativaQuizDTO alternativaQuizDTO) {
        if (alternativaQuizDTO.getTexto() != null) this.textoString = alternativaQuizDTO.getTexto();
        if (alternativaQuizDTO.getCorreta() != null) this.correta = alternativaQuizDTO.getCorreta();
        if (alternativaQuizDTO.getOrdem() != null && alternativaQuizDTO.getOrdem() > 0) this.ordem = alternativaQuizDTO.getOrdem();
    }

    public Boolean isCorreta() {
        return this.correta;
    }

    public String getTexto() {
        return this.textoString;
    }

    public Long getId() {
        return this.id_alternativa_quiz;
    }
}

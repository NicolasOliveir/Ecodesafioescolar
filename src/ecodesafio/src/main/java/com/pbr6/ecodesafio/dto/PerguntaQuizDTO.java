package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.PerguntaQuiz;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class PerguntaQuizDTO {
    private Long id_pergunta_quiz;
    private String enunciado;
    private String tipo;
    private int ordem;
    private Long quiz_id;
    private List<AlternativaQuizDTO> alternativas;
    private Instant created_at;

    public PerguntaQuizDTO(PerguntaQuiz perguntaQuiz) {
        this.id_pergunta_quiz = perguntaQuiz.getId_pergunta_quiz();
        this.enunciado = perguntaQuiz.getEnunciado();
        this.tipo = perguntaQuiz.getTipo();
        this.ordem = perguntaQuiz.getOrdem();
        this.created_at = perguntaQuiz.getCreated_at();
        if (perguntaQuiz.getQuiz() != null) {
            this.quiz_id = perguntaQuiz.getQuiz().getId_quiz();
        }
        if (perguntaQuiz.getAlternativasQuiz() != null && !perguntaQuiz.getAlternativasQuiz().isEmpty()) {
            this.alternativas = perguntaQuiz.getAlternativasQuiz().stream()
                    .map(AlternativaQuizDTO::new)
                    .collect(Collectors.toList());
        }
    }
}

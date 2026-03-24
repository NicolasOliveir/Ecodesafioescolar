package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.AlternativaQuiz;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class AlternativaQuizDTO {
    private Long id_alternativa_quiz;
    private String texto;
    private Boolean correta;
    private Integer ordem;
    private Long pergunta_quiz_id;

    public AlternativaQuizDTO(AlternativaQuiz alternativaQuiz) {
        this.id_alternativa_quiz = alternativaQuiz.getId_alternativa_quiz();
        this.texto = alternativaQuiz.getTextoString();
        this.correta = alternativaQuiz.getCorreta();
        this.ordem = alternativaQuiz.getOrdem();
        if (alternativaQuiz.getPerguntaQuiz() != null) {
            this.pergunta_quiz_id = alternativaQuiz.getPerguntaQuiz().getId_pergunta_quiz();
        }
    }
}

package com.pbr6.ecodesafio.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
public class QuizAIResponseDTO {
    private String titulo;
    private String descricao;
    private Long pontos;
    private List<PerguntaAIDTO> perguntas;

    @Data
    @NoArgsConstructor
    public static class PerguntaAIDTO {
        private String enunciado;
        private String tipo; // multipla_escolha, verdadeiro_falso
        private int ordem;
        private List<AlternativaAIDTO> alternativas;
    }

    @Data
    @NoArgsConstructor
    public static class AlternativaAIDTO {
        private String texto;
        private Boolean correta;
        private Integer ordem;
    }
}


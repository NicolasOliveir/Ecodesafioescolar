package com.pbr6.ecodesafio.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuizResultDTO {
    private String titulo;
    private Long totalPerguntas;
    private Long acertos;
    private Long pontuacao;
    private List<RespostaQuizDTO> respostas;

    // Métodos auxiliares
    public double getPercentualAcerto() {
        return totalPerguntas > 0
            ? (acertos * 100.0) / totalPerguntas
            : 0;
    }

    public boolean isAprovado() {
        return getPercentualAcerto() >= 70; // 70% para aprovação
    }
}


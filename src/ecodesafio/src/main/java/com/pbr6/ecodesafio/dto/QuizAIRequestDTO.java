package com.pbr6.ecodesafio.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class QuizAIRequestDTO {
    private String tema;
    private String nivelEnsino; // Fundamental, Médio, etc.
    private String dificuldade; // Fácil, Médio, Difícil
    private Integer numeroPerguntas; // Quantidade de perguntas desejadas (default: 5)
}

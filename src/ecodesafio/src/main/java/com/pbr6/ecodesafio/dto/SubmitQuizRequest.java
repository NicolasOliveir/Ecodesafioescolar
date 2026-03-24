package com.pbr6.ecodesafio.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.NotNull;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubmitQuizRequest {
    @NotNull(message = "Aluno ID é obrigatório")
    private Long userId;
    @NotNull(message = "Quiz ID é obrigatório")
    private Long quizId;

    @NotNull(message = "Respostas são obrigatórias")
    private Map<Long, Long> respostas; // perguntaId -> alternativaId
}


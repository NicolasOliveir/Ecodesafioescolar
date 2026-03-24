package com.pbr6.ecodesafio.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO para retornar informações de resultado de um aluno em um quiz
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AlunoQuizResultadoDTO {
    private String studentId;
    private String studentName;
    private String avatarUrl;
    private Long score; // Número de acertos
    private Long totalQuestions;
    private String status; // COMPLETED, PENDING, IN_PROGRESS
}


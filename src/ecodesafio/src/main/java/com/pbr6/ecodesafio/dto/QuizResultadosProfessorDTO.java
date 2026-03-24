package com.pbr6.ecodesafio.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * DTO para retornar estatísticas gerais de um quiz para professores
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuizResultadosProfessorDTO {
    private String quizTitle;
    private Long totalParticipants; // Quantos alunos estão alocados
    private Long completedCount; // Quantos já completaram
    private Double averageScore; // Média de acertos
    private Long totalQuestions;
    private List<AlunoQuizResultadoDTO> studentResults;
}


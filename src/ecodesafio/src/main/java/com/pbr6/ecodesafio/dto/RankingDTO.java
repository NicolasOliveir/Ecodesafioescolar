package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class RankingDTO {
    private Long id;
    private String name;
    private Long points;
    private Long quizzes;
    private Long challenges;
    private Long posicao;

    // Construtor para a query JPQL (sem posicao) - aceita Integer
    public RankingDTO(Long id, String name, Long points, Integer quizzes, Integer challenges) {
        this.id = id;
        this.name = name;
        this.points = points;
        this.quizzes = quizzes != null ? quizzes.longValue() : 0L;
        this.challenges = challenges != null ? challenges.longValue() : 0L;
        this.posicao = null; // Será calculado depois
    }

    // Construtor para a query JPQL (sem posicao) - aceita int primitivo
    public RankingDTO(Long id, String name, Long points, int quizzes, int challenges) {
        this.id = id;
        this.name = name;
        this.points = points;
        this.quizzes = (long) quizzes;
        this.challenges = (long) challenges;
        this.posicao = null; // Será calculado depois
    }
}

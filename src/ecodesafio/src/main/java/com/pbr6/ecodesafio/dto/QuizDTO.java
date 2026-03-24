package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.Quiz;
import com.pbr6.ecodesafio.model.Turma;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor 
@JsonIgnoreProperties(ignoreUnknown = true)
public class QuizDTO {
    private Long id_quiz;
    private String titulo;
    private String descricao;
    private Long pontos;
    private Instant data_limite;
    private Instant data_inicio;
    private Instant data_fim;
    private Boolean criado_por_ia;
    private String status;
    private List<Long> turma_id;
    private List<PerguntaQuizDTO> perguntas;
    private List<RespostaQuizDTO> respostas;
    private Instant criado_em;
    private Instant atualizado_em;

    public QuizDTO(Quiz quiz) {
        this.id_quiz = quiz.getId_quiz();
        this.titulo = quiz.getTitulo();
        this.descricao = quiz.getDescricao();
        this.data_limite = quiz.getData_limite();
        this.pontos = quiz.getPontos();
        this.data_inicio = quiz.getData_inicio();
        this.data_fim = quiz.getData_fim();
        this.criado_por_ia = quiz.getCriado_por_ia();
        this.status = quiz.getStatus();
        this.criado_em = quiz.getCriado_em();
        this.atualizado_em = quiz.getAtualizado_em();

        if (quiz.getTurmas() != null && !quiz.getTurmas().isEmpty()) {
            this.turma_id = quiz.getTurmas().stream()
                    .map(Turma::getId_turma)
                    .collect(Collectors.toList());
        }

        if (quiz.getPerguntasQuiz() != null && !quiz.getPerguntasQuiz().isEmpty()) {
            this.perguntas = quiz.getPerguntasQuiz().stream()
                    .map(PerguntaQuizDTO::new)
                    .collect(Collectors.toList());
        }

        if (quiz.getRespostaQuiz() != null && !quiz.getRespostaQuiz().isEmpty()) {
            this.respostas = quiz.getRespostaQuiz().stream()
                    .map(RespostaQuizDTO::new)
                    .collect(Collectors.toList());
        }
    }

}

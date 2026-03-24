package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.AlunoQuiz;
import com.pbr6.ecodesafio.enums.StatusQuiz;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class AlunoQuizDTO {

    private Long id;
    private Long alunoId;
    private Long quizId;
    private String quizTitulo;
    private String quizDescricao;
    private Long quizPontos;
    private StatusQuiz status;
    private Instant dataAlocacao;
    private Instant dataInicio;
    private Instant dataConclusao;
    private Long pontuacao;
    private Long tentativas;

    public AlunoQuizDTO(AlunoQuiz alunoQuiz) {
        this.id = alunoQuiz.getId();
        this.alunoId = alunoQuiz.getAluno().getId_usuario();
        this.quizId = alunoQuiz.getQuiz().getId_quiz();
        this.quizTitulo = alunoQuiz.getQuiz().getTitulo();
        this.quizDescricao = alunoQuiz.getQuiz().getDescricao();
        this.quizPontos = alunoQuiz.getQuiz().getPontos();
        this.status = alunoQuiz.getStatus();
        this.dataAlocacao = alunoQuiz.getDataAlocacao();
        this.dataInicio = alunoQuiz.getDataInicio();
        this.dataConclusao = alunoQuiz.getDataConclusao();
        this.pontuacao = alunoQuiz.getPontuacao();
        this.tentativas = alunoQuiz.getTentativas();
    }
}


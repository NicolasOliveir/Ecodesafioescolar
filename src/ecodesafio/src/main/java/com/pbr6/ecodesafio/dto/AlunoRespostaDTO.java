package com.pbr6.ecodesafio.dto;

import lombok.Builder;

import java.util.List;

@Builder
public record AlunoRespostaDTO (
        Long aluno_id,
        String aluno_nome,
        String aluno_email,
        String quiz_nome,
        Long pontuacao,
        Long acertos,
        Long total_perguntas,
        List<PerguntaQuizDTO> perguntas,
        List<RespostaQuizDTO> respostas
){
}

package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.RespostaQuiz;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class RespostaQuizDTO {
    private Long perguntaId;
    private String textoPergunta;
    private Long alternativaEscolhidaId;
    private String textoAlternativaEscolhida;
    private boolean correta;
    private int pontosObtidos;
    private Long alternativaCorretaId;      // Para mostrar qual era a certa
    private String textoAlternativaCorreta; // Para feedback

    public RespostaQuizDTO(RespostaQuiz resposta) {
        this.perguntaId = resposta.getPergunta().getId();
        this.textoPergunta = resposta.getPergunta().getTexto();
        this.alternativaEscolhidaId = resposta.getAlternativaEscolhida().getId();
        this.textoAlternativaEscolhida = resposta.getAlternativaEscolhida().getTexto();
        this.correta = resposta.isCorreta();
        this.pontosObtidos = resposta.getPontosObtidos();

        // Buscar alternativa correta para feedback
        resposta.getPergunta().getAlternativasQuiz().stream()
            .filter(alt -> alt.isCorreta())
            .findFirst()
            .ifPresent(alternativaCorreta -> {
                this.alternativaCorretaId = alternativaCorreta.getId();
                this.textoAlternativaCorreta = alternativaCorreta.getTexto();
            });
    }
}

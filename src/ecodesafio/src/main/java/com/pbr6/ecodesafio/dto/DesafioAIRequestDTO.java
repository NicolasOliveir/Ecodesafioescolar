package com.pbr6.ecodesafio.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class DesafioAIRequestDTO {
    private String tema;
    private String nivelEnsino; // Fundamental I, Fundamental II, Médio, etc.
    private String dificuldade; // Fácil, Médio, Difícil
    private String tipoEvidencia; // foto, video, texto
}


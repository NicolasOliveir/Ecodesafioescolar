package com.pbr6.ecodesafio.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class DesafioAIResponseDTO {
    private String titulo;
    private String descricao;
    private String instrucoes;
    private Long pontos;
    private String tipo_evidencia;
}


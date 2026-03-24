package com.pbr6.ecodesafio.dto;

import com.pbr6.ecodesafio.model.Conquista;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

/**
 * DTO para transferência de dados de conquistas.
 */
@Data
@NoArgsConstructor
public class ConquistaDTO {
    private Long id;
    private String nome;
    private String descricao;
    private String tipo;
    private Long valorNecessario;
    private String icone;
    private String raridade;
    private Boolean ativa;
    private Instant criadoEm;
    private Instant desbloqueadaEm; // Para quando retornar conquistas do aluno
    private Boolean visualizada;

    public ConquistaDTO(Conquista conquista) {
        this.id = conquista.getId();
        this.nome = conquista.getNome();
        this.descricao = conquista.getDescricao();
        this.tipo = conquista.getTipo().name();
        this.valorNecessario = conquista.getValorNecessario();
        this.icone = conquista.getIcone();
        this.raridade = conquista.getRaridade() != null ? conquista.getRaridade().name() : null;
        this.ativa = conquista.getAtiva();
        this.criadoEm = conquista.getCriadoEm();
    }
}


package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.Desafio;
import com.pbr6.ecodesafio.model.Turma;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class DesafioDTO {
    private Long id;
    private String titulo;
    private String descricao;
    private Long pontos;
    private String instrucoes;
    private String status;
    private Boolean criadoPorIa;
    private Instant dataInicio;
    private Instant dataFim;
    private Instant criado_em;
    private Instant atualizado_em;
    private String tipo_evidencia;
    private List<Long> turma_id;
    private List<TurmaSimplificadaDTO> turmas; // ✅ Adicionado para frontend

    // DTO simplificado para as turmas
    @Data
    @NoArgsConstructor
    public static class TurmaSimplificadaDTO {
        private Long id_turma;
        private String nome_turma;

        public TurmaSimplificadaDTO(Turma turma) {
            this.id_turma = turma.getId_turma();
            this.nome_turma = turma.getNome();
        }
    }

    public DesafioDTO(Desafio desafio){
        this.id = desafio.getId();

        this.titulo = desafio.getTitulo();
        this.descricao = desafio.getDescricao();
        this.pontos = desafio.getPontos();
        this.instrucoes = desafio.getInstrucoes();
        this.status = desafio.getStatus();
        this.criadoPorIa = desafio.getCriadoPorIa();
        this.tipo_evidencia = desafio.getTipo_evidencia();
        this.criado_em = desafio.getCriado_em();
        this.atualizado_em = desafio.getAtualizado_em();
        this.dataInicio = desafio.getDataInicio();
        this.dataFim = desafio.getDataFim();

        if (desafio.getTurmas() != null && !desafio.getTurmas().isEmpty()) {
            // Mantém compatibilidade com código antigo (array de IDs)
            this.turma_id = desafio.getTurmas().stream()
                    .map(Turma::getId_turma)
                    .collect(Collectors.toList());

            // ✅ Adiciona objetos completos das turmas para o frontend
            this.turmas = desafio.getTurmas().stream()
                    .map(TurmaSimplificadaDTO::new)
                    .collect(Collectors.toList());
        }
    }
}
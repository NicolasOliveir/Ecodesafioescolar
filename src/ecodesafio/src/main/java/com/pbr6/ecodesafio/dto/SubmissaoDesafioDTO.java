package com.pbr6.ecodesafio.dto;

import com.pbr6.ecodesafio.model.SubmissaoDesafio;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;

@Data
@NoArgsConstructor
public class SubmissaoDesafioDTO {
    private Long id;
    private boolean status;
    private Boolean correta;
    private Instant dataSubmissao;
    private Long desafioId;
    private Long usuarioId;
    private String desafioTitulo;
    private String usuarioNome;

    public SubmissaoDesafioDTO(SubmissaoDesafio submissao) {
        this.id = submissao.getId();
        // this.resposta = submissao.getResposta();
        this.status = submissao.isStatus();
        this.correta = submissao.getCorreta();
        this.dataSubmissao = submissao.getDataSubmissao();

        if (submissao.getDesafio() != null) {
            this.desafioId = submissao.getDesafio().getId();
            this.desafioTitulo = submissao.getDesafio().getTitulo();
        }
        if (submissao.getUsuario() != null) {
            this.usuarioId = submissao.getUsuario().getId_usuario();
            this.usuarioNome = submissao.getUsuario().getNome();
        }
    }
}
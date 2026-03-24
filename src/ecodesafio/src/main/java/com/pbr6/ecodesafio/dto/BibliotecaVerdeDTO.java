package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.Biblioteca_verde;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class BibliotecaVerdeDTO {
    private Long id_biblioteca_verde;
    private Long id_escola;
    private String titulo;
    private String descricao;
    private String tipo_conteudo;
    private String url_conteudo;
    private String tags;
    private Boolean publico;
    private Instant criado_em;
    private Instant atualizado_em;

    public BibliotecaVerdeDTO(Biblioteca_verde bibliotecaVerde){
        this.id_biblioteca_verde = bibliotecaVerde.getId_biblioteca_verde();
//        this.id_escola = bibliotecaVerde.getId_escola();
        this.titulo = bibliotecaVerde.getTitulo();
        this.descricao = bibliotecaVerde.getDescricao();
        this.tipo_conteudo = bibliotecaVerde.getTipo_conteudo();
        this.url_conteudo = bibliotecaVerde.getUrl_conteudo();
        this.tags = bibliotecaVerde.getTags();
        this.publico = bibliotecaVerde.getPublico();
        this.criado_em = bibliotecaVerde.getCriado_em();
        this.atualizado_em = bibliotecaVerde.getAtualizado_em();
    }
}
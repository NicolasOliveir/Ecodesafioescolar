package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.model.Usuario_conquista;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class UsuarioConquistaDTO {
    private Long id_usuario;
    private Long id_conquista;
    private Instant criado_em;

    public UsuarioConquistaDTO(Usuario_conquista UsuarioConquista){
//        this.id_usuario = UsuarioConquista.getId_usuario();
//        this.id_conquista = UsuarioConquista.getId_conquista();
        this.criado_em = Instant.now();
    }
}

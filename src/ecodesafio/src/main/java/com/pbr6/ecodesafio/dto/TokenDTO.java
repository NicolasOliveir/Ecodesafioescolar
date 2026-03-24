package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.pbr6.ecodesafio.enums.TipoUsuario;

@JsonIgnoreProperties(ignoreUnknown = true)
public class TokenDTO {
    private String login;
    private String token;
    private TipoUsuario tipoUsuario;
}

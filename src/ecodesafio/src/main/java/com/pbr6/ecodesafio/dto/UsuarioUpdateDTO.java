package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class UsuarioUpdateDTO {
    private Long id_usuario;

    private String nome;
    private String email;
    @JsonAlias("role")
    private String perfil;
    private Instant data_nascimento;
    private Long escola_id;
    private Long turma_id;
    private List<Long> turmas_ids;
}

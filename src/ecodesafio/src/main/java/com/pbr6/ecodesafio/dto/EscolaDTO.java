package com.pbr6.ecodesafio.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.model.Escola;
import com.pbr6.ecodesafio.model.Turma;
import com.pbr6.ecodesafio.model.Usuario;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EscolaDTO {
    @JsonProperty(value = "codigo_escola", access = JsonProperty.Access.READ_ONLY)
    @Schema(description = "Código da escola gerado pelo sistema", accessMode = Schema.AccessMode.READ_ONLY)
    private Long codigo_escola;
    private String nome;
    private String cnpj;
    private String endereco;
    private String telefone;

    private List<Long> id_Turma;
    private List<Long> id_Usuario;

    public EscolaDTO(Escola escola){
        this.codigo_escola = escola.getCodigo_escola();
        this.nome = escola.getNome();
        this.cnpj = escola.getCnpj();
        this.endereco = escola.getEndereco();
        this.telefone = escola.getTelefone();
        if (escola.getTurma() == null || escola.getUsuario() == null){
            this.id_Turma = List.of();
            this.id_Usuario = List.of();
        }else {
            List<Long> turmas = escola.getTurma().stream().map(Turma::getId_turma).toList();
            List<Long> usuarios = escola.getUsuario().stream().map(Usuario::getId_usuario).toList();
            this.id_Turma = turmas;
            this.id_Usuario = usuarios;
        }
    }

    public EscolaDTO(Escola escola, List<Turma> turma, List<Usuario> usuario) {
        this.nome = escola.getNome();
        this.cnpj = escola.getCnpj();
        this.endereco = escola.getEndereco();
        this.telefone = escola.getTelefone();
    }
}

package com.pbr6.ecodesafio.dto;


import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.pbr6.ecodesafio.enums.TipoUsuario;
import com.pbr6.ecodesafio.model.Login;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@JsonIgnoreProperties(ignoreUnknown = true)
public class LoginDTO{

    @JsonProperty(value = "id_login", access = JsonProperty.Access.READ_ONLY)
    @Schema(description = "ID do Login", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id_login;

    @NotNull
    @NotBlank
    @JsonAlias({"login","email"})
    private String email;

    @NotNull
    @NotBlank
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String senha;

    private TipoUsuario role;

    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private String senhaProvisoria;

    public LoginDTO(Login login) {
        this.id_login = login.getId_login();
        this.email = login.getEmail();
        this.role = login.getRole();
    }
}
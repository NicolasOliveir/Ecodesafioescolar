package com.pbr6.ecodesafio.model;

import jakarta.persistence.Lob;
import jakarta.persistence.MappedSuperclass;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
@MappedSuperclass
public class Submissao {

    @Lob
    private byte[] resposta;
    private boolean status;
    private Boolean correta;
    private Instant dataSubmissao;
}
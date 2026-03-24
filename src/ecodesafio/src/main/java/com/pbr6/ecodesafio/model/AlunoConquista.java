package com.pbr6.ecodesafio.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Entity
@Table(name = "aluno_conquistas",
    uniqueConstraints = @UniqueConstraint(columnNames = {"aluno_id", "conquista_id"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AlunoConquista {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "aluno_id", nullable = false)
    private Aluno aluno;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "conquista_id", nullable = false)
    private Conquista conquista;
    @Column(name = "desbloqueada_em", nullable = false)
    private Instant desbloqueadaEm;

    @Column(name = "valor_ao_desbloquear")
    private Long valorAoDesbloquear;

    @Column(nullable = false)
    private Boolean visualizada = false;

    @PrePersist
    protected void onCreate() {
        if (desbloqueadaEm == null) {
            desbloqueadaEm = Instant.now();
        }
    }
}


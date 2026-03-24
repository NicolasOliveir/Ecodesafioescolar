package com.pbr6.ecodesafio.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "Usuario")
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "tipo_usuario", discriminatorType = DiscriminatorType.STRING)
@Data
@NoArgsConstructor
public abstract class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(nullable = false)
    private Long id_usuario;

    private String nome;
    private String email;
    private String perfil;
    private Boolean ativo;
    private Instant data_nascimento;
    private Instant criado_em;
    private Instant atualizado_em;

    @ManyToMany(mappedBy = "usuarios")
    private List<Quiz> quizzes;

    @ManyToMany(cascade = {CascadeType.PERSIST, CascadeType.MERGE})
    @JoinTable(
            name = "usuario_desafio",
            joinColumns = @JoinColumn(name = "usuario_id"),
            inverseJoinColumns = @JoinColumn(name = "desafio_id"))
    private List<Desafio> desafios;

    @ManyToOne private Escola escola;

    @ManyToOne private Biblioteca_verde biblioteca_verde;
}



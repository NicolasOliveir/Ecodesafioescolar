package com.pbr6.ecodesafio.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

/**
 * Entidade que representa uma conquista/achievement no sistema.
 * Conquistas são marcos que os alunos podem alcançar ao atingir determinados objetivos,
 * como acumular pontos, completar desafios, ou responder quizzes.
 */
@Entity
@Table(name = "conquistas")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Conquista {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 100)
    private String nome;
    @Column(length = 500)
    private String descricao;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TipoConquista tipo;
    @Column(nullable = false)
    private Long valorNecessario;
    @Column
    private String icone;
    @Enumerated(EnumType.STRING)
    private Raridade raridade;
    @Column(nullable = false)
    private Boolean ativa = true;
    @Column(name = "criado_em")
    private Instant criadoEm;
    public enum TipoConquista {
        PONTOS_TOTAIS,           // Baseado em pontos acumulados
        DESAFIOS_COMPLETADOS,    // Baseado em número de desafios concluídos
        QUIZZES_COMPLETADOS,     // Baseado em número de quizzes completados
        SEQUENCIA_DIAS,          // Baseado em dias consecutivos de atividade
        PONTUACAO_PERFEITA       // Baseado em número de quiz/desafios com pontuação máxima
    }
    public enum Raridade {
        BRONZE,
        PRATA,
        OURO,
        PLATINA,
        DIAMANTE
    }

    @PrePersist
    protected void onCreate() {
        criadoEm = Instant.now();
    }
}


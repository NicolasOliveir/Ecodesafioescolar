package com.pbr6.ecodesafio.model;

import com.pbr6.ecodesafio.dto.RespostaQuizDTO;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

@Entity
@Table(name = "respostas_quiz",
        uniqueConstraints = @UniqueConstraint(
                columnNames = {"usuario_id", "pergunta_quiz_id"}
        ))
@Data
@NoArgsConstructor
public class RespostaQuiz {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_resposta_quiz;

    private Instant created_at;

    @ManyToOne(optional = false)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @ManyToOne(optional = false)
    @JoinColumn(name = "pergunta_quiz_id", nullable = false)
    private PerguntaQuiz pergunta;

    @ManyToOne(optional = false)
    @JoinColumn(name = "alternativa_escolhida_id", nullable = false)
    private AlternativaQuiz alternativaEscolhida;

    @ManyToOne
    private Quiz quiz;

    public RespostaQuiz(RespostaQuizDTO respostaQuizDTO) {
        this.created_at = Instant.now();
    }

    public boolean isCorreta() {
        return alternativaEscolhida != null && alternativaEscolhida.isCorreta();
    }

    public int getPontosObtidos() {
        return isCorreta() ? 10 : 0;
    }

    public void atualizar(RespostaQuizDTO respostaQuizDTO) {
    }
}

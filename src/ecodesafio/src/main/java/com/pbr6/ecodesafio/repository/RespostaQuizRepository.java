package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.RespostaQuiz;
import com.pbr6.ecodesafio.model.Usuario;
import com.pbr6.ecodesafio.model.PerguntaQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RespostaQuizRepository extends JpaRepository<RespostaQuiz, Long> {
    boolean existsByUsuarioAndPergunta(Usuario usuario, PerguntaQuiz pergunta);

    @Query("SELECT r FROM RespostaQuiz r WHERE r.usuario.id_usuario = :usuarioId AND r.pergunta.id_pergunta_quiz = :quizId")
    List<RespostaQuiz> findByUsuarioIdAndPerguntaQuizId(Long usuarioId, Long quizId);

    @Query("SELECT r FROM RespostaQuiz r WHERE r.usuario.id_usuario = :usuarioId AND r.quiz.id_quiz = :quizId")
    List<RespostaQuiz> findByUsuarioIdAndQuizId(@Param("usuarioId") Long usuarioId, @Param("quizId") Long quizId);

    @Query("SELECT COUNT(r) FROM RespostaQuiz r WHERE r.usuario.id_usuario = :usuarioId AND r.quiz.id_quiz = :quizId AND r.alternativaEscolhida.correta = true")
    Long countCorrectAnswersByUsuarioAndQuiz(@Param("usuarioId") Long usuarioId, @Param("quizId") Long quizId);
}


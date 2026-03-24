package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.AlunoQuiz;
import com.pbr6.ecodesafio.enums.StatusQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AlunoQuizRepository extends JpaRepository<AlunoQuiz, Long> {

    @Query("SELECT aq FROM AlunoQuiz aq WHERE aq.aluno.id_usuario = :alunoId AND aq.status IN :statuses")
    List<AlunoQuiz> findByAlunoIdAndStatusIn(
            @Param("alunoId") Long alunoId,
            @Param("statuses") List<StatusQuiz> statuses
    );

    @Query("SELECT aq FROM AlunoQuiz aq WHERE aq.aluno.id_usuario = :alunoId AND aq.status = :status")
    List<AlunoQuiz> findByAlunoIdAndStatus(
            @Param("alunoId") Long alunoId,
            @Param("status") StatusQuiz status
    );

    @Query("SELECT aq FROM AlunoQuiz aq WHERE aq.aluno.id_usuario = :alunoId AND aq.quiz.id_quiz = :quizId")
    Optional<AlunoQuiz> findByAlunoIdAndQuizId(
            @Param("alunoId") Long alunoId,
            @Param("quizId") Long quizId
    );

    @Query("SELECT aq FROM AlunoQuiz aq JOIN Aluno a ON aq.aluno.id_usuario = a.id_usuario WHERE a.turma.id_turma IN :turmaIds AND aq.aluno.id_usuario = :alunoId")
    List<AlunoQuiz> findByTurmaIdsAndAlunoId(
            @Param("turmaIds") List<Long> turmaIds,
            @Param("alunoId") Long alunoId
    );

    @Query("SELECT COUNT(aq) FROM AlunoQuiz aq " +
            "JOIN aq.quiz q " +
            "WHERE aq.aluno.id_usuario = :alunoId " +
            "AND aq.status = 'COMPLETED' " +
            "AND aq.pontuacao = q.pontos")
    Long countPontuacoesPerfeitas(Long alunoId);

    @Query("SELECT COUNT(aq) FROM AlunoQuiz aq WHERE aq.aluno.id_usuario = :alunoId AND aq.status = :status")
    Long countByAlunoIdAndStatus(Long alunoId, StatusQuiz status);

    @Query("SELECT aq FROM AlunoQuiz aq WHERE aq.quiz.id_quiz = :quizId")
    List<AlunoQuiz> findByQuizId(@Param("quizId") Long quizId);

    @Query("SELECT CASE WHEN COUNT(aq) > 0 THEN true ELSE false END FROM AlunoQuiz aq WHERE aq.aluno.id_usuario = :usuarioId AND aq.quiz.id_quiz = :quizId")
    boolean existsByUsuarioIdAndQuizId(@Param("usuarioId") Long usuarioId, @Param("quizId") Long quizId);

}
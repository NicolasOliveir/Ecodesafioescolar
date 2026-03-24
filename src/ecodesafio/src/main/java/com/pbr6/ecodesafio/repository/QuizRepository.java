package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface QuizRepository extends JpaRepository<Quiz, Long> {

    @Query("SELECT DISTINCT q FROM Quiz q JOIN q.turmas t WHERE t.id_turma IN :turmaIds")
    List<Quiz> findQuizzesByTurmaId(@Param("turmaIds") List<Long> turmaIds);

}
package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.PerguntaQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PerguntaQuizRepository extends JpaRepository<PerguntaQuiz, Long> {
}


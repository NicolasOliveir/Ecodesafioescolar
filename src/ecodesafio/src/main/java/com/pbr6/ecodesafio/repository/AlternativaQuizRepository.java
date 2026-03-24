package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.AlternativaQuiz;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AlternativaQuizRepository extends JpaRepository<AlternativaQuiz, Long> {
}


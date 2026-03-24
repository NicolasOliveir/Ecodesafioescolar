package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.dto.ProfessorDTO;
import com.pbr6.ecodesafio.model.Professor;
import com.pbr6.ecodesafio.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProfessorRepository extends JpaRepository<Professor, Long> {
  Optional<Professor> findByEmail(String email);

  @Query("SELECT p FROM Professor p WHERE p.escola.codigo_escola = :idEscola")
  List<Professor> findByEscola_idEscola(Long idEscola);

  List<Professor> findByAtivoTrue();
}

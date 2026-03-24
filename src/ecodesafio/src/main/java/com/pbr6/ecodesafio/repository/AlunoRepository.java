package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.Aluno;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;


@Repository
public interface AlunoRepository extends JpaRepository<Aluno, Long> {
  @Query("SELECT a FROM Aluno a WHERE a.turma.id_turma = :turmaId")
  List<Aluno> findByTurmaId_turma(Long turmaId);

  @Query("SELECT a FROM Aluno a WHERE a.escola.codigo_escola = :idEscola")
  List<Aluno> findByEscola_idEscola(Long idEscola);
}

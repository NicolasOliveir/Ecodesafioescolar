package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.Turma;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface TurmaRepository extends JpaRepository<Turma, Long> {

    @Query("SELECT t FROM Turma t WHERE t.escola.codigo_escola = :idEscola")
    List<Turma> findAllByEscola_codigo_escola(Long idEscola);

    @Query("SELECT t FROM Turma t WHERE t.professor.id_usuario = :idProfessor")
    List<Turma> findByProfessorIdUsuario(Long idProfessor);

    @Query("SELECT t FROM Turma t JOIN t.usuarios u WHERE u.id_usuario = :alunoId")
    Turma findByUsuarioId(Long alunoId);
}

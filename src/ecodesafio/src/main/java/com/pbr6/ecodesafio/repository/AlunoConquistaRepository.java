package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.AlunoConquista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AlunoConquistaRepository extends JpaRepository<AlunoConquista, Long> {

    @Query("SELECT ac FROM AlunoConquista ac JOIN FETCH ac.conquista WHERE ac.aluno.id_usuario = :alunoId")
    List<AlunoConquista> findByAlunoId(Long alunoId);

    @Query("SELECT CASE WHEN COUNT(ac) > 0 THEN true ELSE false END FROM AlunoConquista ac " +
           "WHERE ac.aluno.id_usuario = :alunoId AND ac.conquista.id = :conquistaId")
    boolean existsByAlunoIdUsuarioAndConquistaId(Long alunoId, Long conquistaId);

    @Query("SELECT ac FROM AlunoConquista ac JOIN FETCH ac.conquista " +
           "WHERE ac.aluno.id_usuario = :alunoId AND ac.visualizada = false")
    List<AlunoConquista> findConquistasNaoVisualizadas(Long alunoId);

    @Query("SELECT COUNT(ac) FROM AlunoConquista ac WHERE ac.aluno.id_usuario = :alunoId")
    long countByAlunoIdUsuario(Long alunoId);

    @Query("SELECT ac FROM AlunoConquista ac WHERE ac.aluno.id_usuario = :alunoId " +
           "AND ac.conquista.id = :conquistaId")
    Optional<AlunoConquista> findByAlunoIdUsuarioAndConquistaId(Long alunoId, Long conquistaId);
}


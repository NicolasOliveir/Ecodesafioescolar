package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.SubmissaoDesafio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface SubmissaoDesafioRepository extends JpaRepository<SubmissaoDesafio, Long> {
    @Query("SELECT s FROM SubmissaoDesafio s JOIN FETCH s.usuario JOIN FETCH s.desafio")
    List<SubmissaoDesafio> findAllWithUsuarioAndDesafio();

    @Query("SELECT s FROM SubmissaoDesafio s JOIN FETCH s.usuario u JOIN FETCH s.desafio WHERE u.id_usuario = :usuarioId")
    List<SubmissaoDesafio> findByUsuarioId(Long usuarioId);


    @Query("SELECT COUNT(s) FROM SubmissaoDesafio s " +
            "WHERE s.usuario.id_usuario = :alunoId " +
            "AND s.status = true ")
    Long countCompletedByAlunoId(Long alunoId);
}
package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.Desafio;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DesafioRepository extends JpaRepository<Desafio, Long> {
    @Query("select d from Desafio d join d.usuarios u where u.id_usuario = :idUsuario")
    List<Desafio> findAllByUsuarios_Id(Long idUsuario);

    @Query("select distinct d from Desafio d join d.turmas t where t.id_turma in :turmaIds")
    List<Desafio> findAllByTurmas_IdIn(List<Long> turmaIds);

    @Modifying
    @Query(value = "DELETE FROM usuario_desafio WHERE desafio_id = :desafioId", nativeQuery = true)
    void deleteUsuarioDesafioAssociations(Long desafioId);

    @Modifying
    @Query(value = "DELETE FROM desafio_turma WHERE desafio_id = :desafioId", nativeQuery = true)
    void deleteDesafioTurmaAssociations(Long desafioId);
}

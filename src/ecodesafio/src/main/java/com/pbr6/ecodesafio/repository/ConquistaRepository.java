package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.Conquista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ConquistaRepository extends JpaRepository<Conquista, Long> {

    List<Conquista> findByTipoAndAtivaTrue(Conquista.TipoConquista tipo);

    @Query("SELECT c FROM Conquista c WHERE c.tipo = 'PONTOS_TOTAIS' " +
           "AND c.ativa = true AND c.valorNecessario <= :pontos")
    List<Conquista> findConquistasDisponiveisPorPontos(Long pontos);
}


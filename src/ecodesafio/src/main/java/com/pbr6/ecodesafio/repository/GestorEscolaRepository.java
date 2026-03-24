package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.GestorEscola;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositório JPA para a entidade GestorEscola
 */
@Repository
public interface GestorEscolaRepository extends JpaRepository<GestorEscola, Long> {

  /**
   * Busca todos os gestores de uma escola específica
   * @param escolaId ID da escola
   * @return Lista de gestores da escola
   */
  @Query("SELECT g FROM GestorEscola g WHERE g.escola.codigo_escola = :escolaId")
  List<GestorEscola> findByEscola_idEscola(@Param("escolaId") Long escolaId);

  /**
   * Busca todos os gestores ativos
   * @return Lista de gestores ativos
   */
  List<GestorEscola> findByAtivoTrue();

  /**
   * Busca gestores ativos de uma escola específica
   * @param escolaId ID da escola
   * @return Lista de gestores ativos da escola
   */
  @Query("SELECT g FROM GestorEscola g WHERE g.escola.codigo_escola = :escolaId AND g.ativo = true")
  List<GestorEscola> findByEscolaAndAtivoTrue(@Param("escolaId") Long escolaId);


  GestorEscola findByEmail(String email);
}


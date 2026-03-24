package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.Administrador;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AdministradorRepository extends JpaRepository<Administrador, Long> {
  Optional<Administrador> findByEmail(String email);

  @Query("SELECT a FROM Administrador a WHERE a.escola.codigo_escola = :idEscola")
  List<Administrador> findByEscola_idEscola(Long idEscola);

  List<Administrador> findByAtivoTrue();
}


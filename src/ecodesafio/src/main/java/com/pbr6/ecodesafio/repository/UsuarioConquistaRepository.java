package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.model.Usuario_conquista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface UsuarioConquistaRepository extends JpaRepository<Usuario_conquista, Long> {
    @Query("SELECT uc FROM Usuario_conquista uc WHERE uc.usuario.id_usuario = :usuarioId")
    List<Usuario_conquista> findByUsuarioId(@Param("usuarioId") Long usuarioId);
}

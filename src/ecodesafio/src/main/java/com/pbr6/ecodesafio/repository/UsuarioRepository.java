package com.pbr6.ecodesafio.repository;

import com.pbr6.ecodesafio.dto.RankingDTO;
import com.pbr6.ecodesafio.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    List<Usuario> findByAtivoTrue();

    @Query("SELECT u FROM Usuario u WHERE u.escola.codigo_escola = :idEscola")
    List<Usuario> findByEscola_idEscola(Long idEscola);

    @Query("SELECT new com.pbr6.ecodesafio.dto.RankingDTO(u.id_usuario, u.nome, u.pontosTotais, SIZE(u.quizzes), SIZE(u.desafios))" +
            " FROM Aluno u WHERE u.turma.id_turma IN :turmas ORDER BY u.pontosTotais DESC")
    List<RankingDTO> rankingGeral(List<Long> turmas);

    @Query("SELECT u FROM Usuario u WHERE u.escola.codigo_escola = :idEscola AND u.perfil not in ('ADMINISTRADOR','GESTOR_ESCOLA')")
    List<Usuario> retornaAlunosDaEscola(Long idEscola);

    @Query("SELECT u FROM Aluno u WHERE u.turma.id_turma = :turmaId")
    List<Usuario> findAlunosByTurmaId(@Param("turmaId") Long turmaId);

}

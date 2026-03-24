package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.UsuarioDTO;
import com.pbr6.ecodesafio.model.Usuario;
import com.pbr6.ecodesafio.repository.UsuarioRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service para consultas genéricas de Usuario.
 * Para criação/atualização específica, use:
 * - AlunoService para alunos
 * - ProfessorService para professores
 */
@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    /**
     * Lista todos os usuários (Alunos e Professores)
     */
    public List<UsuarioDTO> getAllUsuarios() {
        return usuarioRepository.findByAtivoTrue().stream()
            .map(UsuarioDTO::new)
            .toList();
    }

    /**
     * Busca um usuário por ID (pode ser Aluno ou Professor)
     */
    public UsuarioDTO getUsuarioById(Long id) {
        return usuarioRepository.findById(id)
            .map(UsuarioDTO::new)
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
    }

    /**
     * Busca a entidade Usuario por ID (para uso interno nos services)
     */
    public Usuario getUsuarioEntityById(Long id) {
        return usuarioRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
    }

    /**
     * Lista usuários por escola
     */
    public List<UsuarioDTO> getUsuariosByEscola(Long escolaId) {
        return usuarioRepository.findByEscola_idEscola(escolaId).stream()
            .map(UsuarioDTO::new)
            .toList();
    }

    /**
     * Lista apenas usuários ativos
     */
    public List<UsuarioDTO> getUsuariosAtivos() {
        return usuarioRepository.findByAtivoTrue().stream()
            .map(UsuarioDTO::new)
            .toList();
    }

    @Transactional
    public void deleteUsuario(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        usuario.setAtivo(false);
    }

    public List<UsuarioDTO> getUsuariosByGestor(Long gestorId) {
        Long escolaId = usuarioRepository.findById(gestorId)
                .map(Usuario::getEscola)
                .map(escola -> escola.getCodigo_escola())
                .orElseThrow(() -> new RuntimeException("Gestor não encontrado"));
        return usuarioRepository.retornaAlunosDaEscola(escolaId).stream()
                .map(UsuarioDTO::new)
                .toList();
    }
}

package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.UsuarioConquistaDTO;
import com.pbr6.ecodesafio.model.Conquista;
import com.pbr6.ecodesafio.model.Usuario;
import com.pbr6.ecodesafio.model.Usuario_conquista;
import com.pbr6.ecodesafio.repository.ConquistaRepository;
import com.pbr6.ecodesafio.repository.UsuarioConquistaRepository;
import com.pbr6.ecodesafio.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UsuarioConquistaService
{
    @Autowired
    private UsuarioConquistaRepository UCrepository;
    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private ConquistaRepository conquistaRepository;

    public List<Usuario_conquista> listarConquistasPorUsuario(Long usuarioId) {
        return UCrepository.findByUsuarioId(usuarioId);
    }

    public Usuario_conquista createUsuarioConquista(UsuarioConquistaDTO dto) {
        Usuario usuario = usuarioRepository.findById(dto.getId_usuario()).orElseThrow(() -> new RuntimeException("Usuário não encontrado"));
        Conquista conquista = conquistaRepository.findById(dto.getId_conquista()).orElseThrow(() -> new RuntimeException("Conquista não encontrada"));
        Usuario_conquista novoUsuario = new Usuario_conquista();

        if(usuario != null && conquista != null){
            novoUsuario = UCrepository.save(new Usuario_conquista(usuario, conquista));
        }
        return novoUsuario;
    }

    public void deleteUsarioConquista(Long idUsuariroConquista) {
        UCrepository.deleteById(idUsuariroConquista);
    }
}

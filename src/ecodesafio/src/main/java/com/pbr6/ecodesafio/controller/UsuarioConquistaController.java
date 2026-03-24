package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.UsuarioConquistaDTO;
import com.pbr6.ecodesafio.model.Usuario_conquista;
import com.pbr6.ecodesafio.service.UsuarioConquistaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usuario_conquista")
public class UsuarioConquistaController {
    private UsuarioConquistaService service;

    @GetMapping("/{usuarioId}")
    public ResponseEntity<List<Usuario_conquista>> listar(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(service.listarConquistasPorUsuario(usuarioId));
    }

    @PostMapping
    public ResponseEntity<Usuario_conquista> createUsuarioConquista(@RequestBody UsuarioConquistaDTO dto) {
        return ResponseEntity.ok().body(service.createUsuarioConquista(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Usuario_conquista> deleteUsarioConquista(@PathVariable Long id) {
        service.deleteUsarioConquista(id);
        return ResponseEntity.noContent().build();
    }
}

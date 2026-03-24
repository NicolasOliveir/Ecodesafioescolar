package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.BibliotecaVerdeDTO;
import com.pbr6.ecodesafio.dto.UsuarioDTO;
import com.pbr6.ecodesafio.model.Biblioteca_verde;
import com.pbr6.ecodesafio.service.BibliotecaVerdeService;
import com.pbr6.ecodesafio.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/biblioteca_Verde")
public class BibliotecaVerdeController {
    @Autowired
    private BibliotecaVerdeService bibliotecaVerdeService;

    @GetMapping
    public ResponseEntity<List<BibliotecaVerdeDTO>> getAllBibliotecas() {
        return ResponseEntity.ok(bibliotecaVerdeService.getAllBibliotecas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BibliotecaVerdeDTO> getBibliotecaById(@PathVariable Long id) {
        return ResponseEntity.ok(bibliotecaVerdeService.getBibliotecaById(id));
    }

    @PostMapping
    public ResponseEntity<Biblioteca_verde> createBiblioteca(@RequestBody BibliotecaVerdeDTO bibliotecaVerdeDTO) {
        return ResponseEntity.ok().body(bibliotecaVerdeService.createBiblioteca(bibliotecaVerdeDTO));
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Biblioteca_verde> updateBiblioteca(@PathVariable Long id, @RequestBody BibliotecaVerdeDTO bibliotecaVerdeDTO) {
        return ResponseEntity.ok(bibliotecaVerdeService.updateBiblioteca(id, bibliotecaVerdeDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Biblioteca_verde> deleteBiblioteca(@PathVariable Long id) {
        bibliotecaVerdeService.deleteBiblioteca(id);
        return ResponseEntity.noContent().build();
    }
}

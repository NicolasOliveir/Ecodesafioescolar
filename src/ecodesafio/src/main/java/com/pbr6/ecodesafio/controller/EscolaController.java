package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.EscolaDTO;
import com.pbr6.ecodesafio.dto.EscolaUpdateDTO;
import com.pbr6.ecodesafio.service.EscolaService;
import jakarta.persistence.EntityNotFoundException;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

@RestController
@RequestMapping("/escolas")
public class EscolaController {
    private final EscolaService escolaService;

    public EscolaController(EscolaService service) {
        this.escolaService = service;
    }

    @GetMapping
    public List<EscolaDTO> getAll() {
        return escolaService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EscolaDTO> getById(@PathVariable Long id) {
        EscolaDTO encontrado = escolaService.findById(id);
        return ResponseEntity.ok(encontrado);
    }

    @PostMapping
    public ResponseEntity<EscolaDTO> create(@RequestBody EscolaDTO escola) {
        escolaService.create(escola);
        return ResponseEntity.ok(escola);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EscolaDTO> update(@PathVariable Long id, @RequestBody EscolaUpdateDTO escola) {
        try {
            EscolaDTO updated = escolaService.update(id, escola);
            return ResponseEntity.ok(updated);
        } catch (EntityNotFoundException ex) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        try {
            escolaService.delete(id);
            return ResponseEntity.noContent().build();
        } catch (EntityNotFoundException ex) {
            return ResponseEntity.notFound().build();
        }
    }
}

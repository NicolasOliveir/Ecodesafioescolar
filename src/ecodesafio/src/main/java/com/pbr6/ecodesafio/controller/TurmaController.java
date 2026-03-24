package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.TurmaDTO;
import com.pbr6.ecodesafio.service.TurmaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/turmas")
public class TurmaController {
    @Autowired
    private TurmaService turmaService;

    @GetMapping
    public List<TurmaDTO> getAllTurmas() {
        return turmaService.getAllTurmas();
    }

    @GetMapping("/{id}")
    public TurmaDTO getTurmaById(@PathVariable Long id) {
        return turmaService.getTurmaById(id);
    }

    @GetMapping("/escola/{escolaId}")
    public List<TurmaDTO> getTurmasByEscola(@PathVariable Long escolaId) {
        return turmaService.getTurmasByEscola(escolaId);
    }

    @GetMapping("/usuario/{id}")
    public TurmaDTO getTurmasByUsuario(@PathVariable Long id) {
        return turmaService.getTurmaByIdUsuario(id);
    }

    @GetMapping("/professor/{id}")
    public List<TurmaDTO> getTurmasByProfessor(@PathVariable Long id) {
        return turmaService.retornaTodasAsTurmaDoProfessor(id);
    }

    @PostMapping
    public void createTurma(@RequestBody TurmaDTO turmaDTO) {
        turmaService.createTurma(turmaDTO);
    }

    @PutMapping("/{id}")
    @Transactional
    public void updateTurma(@PathVariable Long id, @RequestBody TurmaDTO turmaDTO) {
        turmaService.updateTurma(id, turmaDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteTurma(@PathVariable Long id) {
        turmaService.deleteTurma(id);
    }
}

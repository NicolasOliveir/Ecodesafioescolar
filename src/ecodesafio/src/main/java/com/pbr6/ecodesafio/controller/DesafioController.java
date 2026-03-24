package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.DesafioAIRequestDTO;
import com.pbr6.ecodesafio.dto.DesafioDTO;
import com.pbr6.ecodesafio.model.Desafio;
import com.pbr6.ecodesafio.repository.DesafioRepository;

import java.util.List;

import com.pbr6.ecodesafio.service.DesafioService;
import org.springframework.data.util.TypeCollector;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

@RestController
@RequestMapping("/desafios")
public class DesafioController {
    private final DesafioService desafioService;

    public DesafioController(DesafioService desafioService) {
        this.desafioService = desafioService;
    }

    @GetMapping
    public ResponseEntity<List<DesafioDTO>> retornaTodosDesafios() {
        List<DesafioDTO> desafios = desafioService.retornaTodosDesafios();
        return ResponseEntity.ok(desafios);
    }

    @GetMapping("usuario/{idUsuario}")
    public ResponseEntity<List<DesafioDTO>> retornaTodosDesafiosPorUsuario(@PathVariable Long idUsuario) {
       var desafios = desafioService.retornaTodosDesafiosUsuario(idUsuario);
       return ResponseEntity.ok(desafios);
    }

    @GetMapping("{id}")
    public ResponseEntity<DesafioDTO> retornaDesafioPorId(@PathVariable Long id) {
        DesafioDTO desafio = desafioService.retornaDesafioPorId(id);
        return ResponseEntity.ok(desafio);
    }

    @GetMapping("/turmas")
    public ResponseEntity<List<DesafioDTO>> retornaTodosDesafiosPorTurma(@RequestParam List<Long> turmas) {
        List<DesafioDTO> desafios = desafioService.retornaDesafiosPorTurmas(turmas);
        return ResponseEntity.ok(desafios);
    }

    @PostMapping()
    public ResponseEntity<DesafioDTO> salvaDesafio(@RequestBody DesafioDTO desafioDto, UriComponentsBuilder uriBuilder) {

        // 2. O Service agora deve retornar a entidade salva (para pegarmos o ID)
        Desafio desafioSalvo = desafioService.criaDesafio(desafioDto);

        var uri = uriBuilder.path("/desafios/{id}").buildAndExpand(desafioSalvo.getId()).toUri();

        // 3. Retornar um DesafioDTO (em vez da entidade)
        return ResponseEntity.created(uri).body(new DesafioDTO(desafioSalvo));
    }

    @PostMapping("/generate-ai")
    public ResponseEntity<DesafioDTO> gerarDesafioComIA(
            @RequestBody DesafioAIRequestDTO request,
            @RequestParam(required = false) Long turmaId
    ) {
        try {
            DesafioDTO desafio = desafioService.gerarDesafioComIA(request, turmaId);
            return ResponseEntity.ok(desafio);
        } catch (IllegalStateException e) {
            return ResponseEntity.status(503).build(); // Service Unavailable
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    @PatchMapping("/{id}")
    public ResponseEntity<DesafioDTO> atualizaDesafio(@PathVariable Long id, @RequestBody DesafioDTO desafio) {
        DesafioDTO desafioAtualizado = desafioService.atualizarDesafio(id, desafio);
        return ResponseEntity.ok(desafioAtualizado);
    }

    @DeleteMapping("{id}")
    public ResponseEntity deletaDesafio(@PathVariable Long id) {
        desafioService.deletarDesafio(id);
        return ResponseEntity.noContent().build();
    }
}
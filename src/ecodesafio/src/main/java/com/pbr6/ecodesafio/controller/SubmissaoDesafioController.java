package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.SubmissaoDesafioDTO;
import com.pbr6.ecodesafio.model.SubmissaoDesafio;
import com.pbr6.ecodesafio.service.SubmissaoDesafioService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.net.URI;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/submissao-desafios")
public class SubmissaoDesafioController {
  private final SubmissaoDesafioService service;

  public SubmissaoDesafioController(SubmissaoDesafioService service) {
    this.service = service;
  }

  @GetMapping
  public ResponseEntity<List<SubmissaoDesafioDTO>> getAll() {
    List<SubmissaoDesafioDTO> dtos =
        service.findAll().stream().map(SubmissaoDesafioDTO::new).collect(Collectors.toList());
    return ResponseEntity.ok(dtos);
  }

  @GetMapping("/{id}")
  public ResponseEntity<SubmissaoDesafioDTO> getById(@PathVariable Long id) {
    SubmissaoDesafio found = service.findById(id);
    if (found == null) {
        return ResponseEntity.noContent().build();
    }
    return ResponseEntity.ok(new SubmissaoDesafioDTO(found));
  }

  @GetMapping("/usuario/{usuarioId}")
  public ResponseEntity<List<SubmissaoDesafioDTO>> getByUsuarioId(@PathVariable Long usuarioId) {
    List<SubmissaoDesafioDTO> dtos =
        service.findByUsuarioId(usuarioId).stream()
            .map(SubmissaoDesafioDTO::new)
            .collect(Collectors.toList());
    return ResponseEntity.ok(dtos);
  }

  @GetMapping(value = "/{id}/imagem")
  public ResponseEntity<byte[]> getImagem(@PathVariable Long id) {
    try {
      byte[] imagem = service.getImagemSubmissao(id);
      return ResponseEntity.ok().header("Content-Type", "image/jpeg").body(imagem);
    } catch (EntityNotFoundException e) {
      return ResponseEntity.notFound().build();
    }
  }

  @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  public ResponseEntity<SubmissaoDesafioDTO> create(
      @RequestParam("usuarioId") Long usuarioId,
      @RequestParam("desafioId") Long desafioId,
      @RequestParam("file") MultipartFile file,
      UriComponentsBuilder uriBuilder) {

    try {
      SubmissaoDesafio created = service.create(usuarioId, desafioId, file);

      URI uri = uriBuilder.path("/submissao-desafios/{id}").buildAndExpand(created.getId()).toUri();

      return ResponseEntity.created(uri).body(new SubmissaoDesafioDTO(created));
    } catch (IOException e) {
      return ResponseEntity.status(500).build();
    } catch (EntityNotFoundException e) {
      return ResponseEntity.status(404).build();
    }
  }

  @PutMapping("/{id}")
  public ResponseEntity<SubmissaoDesafioDTO> update(
      @PathVariable Long id, @RequestBody SubmissaoDesafioDTO submissaoDTO) {
    try {
      SubmissaoDesafio updated = service.update(id, submissaoDTO);

      return ResponseEntity.ok(new SubmissaoDesafioDTO(updated));
    } catch (EntityNotFoundException ex) {
      return ResponseEntity.notFound().build();
    }
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id) {
    try {
      service.delete(id);
      return ResponseEntity.noContent().build();
    } catch (EntityNotFoundException ex) {
      return ResponseEntity.notFound().build();
    }
  }
}

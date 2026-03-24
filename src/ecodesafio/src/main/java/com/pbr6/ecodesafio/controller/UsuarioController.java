package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.AlunoDTO;
import com.pbr6.ecodesafio.dto.ProfessorDTO;
import com.pbr6.ecodesafio.dto.UsuarioDTO;
import com.pbr6.ecodesafio.dto.UsuarioUpdateDTO;
import com.pbr6.ecodesafio.enums.TipoUsuario;
import com.pbr6.ecodesafio.service.AlunoService;
import com.pbr6.ecodesafio.service.ProfessorService;
import com.pbr6.ecodesafio.service.UsuarioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/usuarios")
@Tag(name = "Usuario", description = "API para consultas genéricas de usuários (Alunos e Professores)")
public class UsuarioController {

  @Autowired
  private UsuarioService usuarioService;
    @Autowired
    private AlunoService alunoService;
    @Autowired
    private ProfessorService professorService;

    @GetMapping
  @Operation(summary = "Listar todos os usuários (Alunos e Professores)")
  public ResponseEntity<List<UsuarioDTO>> getAllUsuarios() {
    return ResponseEntity.ok(usuarioService.getAllUsuarios());
  }

  @GetMapping("/gestor/{id}")
  @Operation
  public ResponseEntity<List<UsuarioDTO>> getUsuarioGestor(@PathVariable Long id) {
      return ResponseEntity.ok(usuarioService.getUsuariosByGestor(id));
  }

  @GetMapping("/{id}")
  @Operation(summary = "Buscar usuário por ID")
  public ResponseEntity<UsuarioDTO> getUsuarioById(@PathVariable Long id) {
    return ResponseEntity.ok(usuarioService.getUsuarioById(id));
  }

  @GetMapping("/escola/{escolaId}")
  @Operation(summary = "Listar usuários por escola")
  public ResponseEntity<List<UsuarioDTO>> getUsuariosByEscola(@PathVariable Long escolaId) {
    return ResponseEntity.ok(usuarioService.getUsuariosByEscola(escolaId));
  }

  @GetMapping("/ativos")
  @Operation(summary = "Listar apenas usuários ativos")
  public ResponseEntity<List<UsuarioDTO>> getUsuariosAtivos() {
    return ResponseEntity.ok(usuarioService.getUsuariosAtivos());
  }

  @PutMapping("/{id}")
  public ResponseEntity<UsuarioDTO> atualizarUsuario(@PathVariable Long id, @RequestBody UsuarioUpdateDTO dto) {
      UsuarioDTO user = null;
      if (dto.getPerfil().equalsIgnoreCase(TipoUsuario.ALUNO.toString())){
          AlunoDTO alunoDto = new AlunoDTO(dto);
          user = new UsuarioDTO(alunoService.atualizar(id,alunoDto));
      }else if (dto.getPerfil().equalsIgnoreCase(TipoUsuario.PROFESSOR.toString())){
          ProfessorDTO professorDTO = new ProfessorDTO(dto);
          user = new UsuarioDTO(professorService.atualizar(id,professorDTO));
      }
      return ResponseEntity.ok(user);
  }

  @DeleteMapping("/{id}")
  @Operation(summary = "Deletar um usuário (Aluno ou Professor)")
  public ResponseEntity<Void> deleteUsuario(@PathVariable Long id) {
    usuarioService.deleteUsuario(id);
    return ResponseEntity.noContent().build();
  }
}

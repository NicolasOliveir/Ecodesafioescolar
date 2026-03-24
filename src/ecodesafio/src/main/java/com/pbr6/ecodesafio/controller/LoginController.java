package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.LoginDTO;
import com.pbr6.ecodesafio.dto.SessionDTO;
import com.pbr6.ecodesafio.model.Login;
import com.pbr6.ecodesafio.service.LoginService;
import com.pbr6.ecodesafio.service.TokenService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.BadCredentialsException;

import java.util.HashMap;
import java.util.Map;


@RestController
@RequestMapping("/login")
public class LoginController {

    @Autowired
    private LoginService loginService;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private AuthenticationManager manager;

    @PostMapping()
    public ResponseEntity<Map<String, Object>> login(@RequestBody @Valid LoginDTO login) {
        var token = new UsernamePasswordAuthenticationToken(login.getEmail(), login.getSenha());
        var authentication = manager.authenticate(token);
        var tokenGerado = tokenService.authenticate((Login)authentication.getPrincipal());

        // Extrai o ID do usuário usando o TokenService
        var userId = tokenService.getUserIdFromToken(tokenGerado);

        Map<String, Object> response = new HashMap<>();
        response.put("token", tokenGerado);
        response.put("session", loginService.retornaSessao(userId));
        return ResponseEntity.ok(response);
    }

    @PostMapping("/autentication")
    public ResponseEntity<?> authenticateUser(@RequestBody @Valid LoginDTO loginDTO) {
        try {
            Login loginAutenticado = loginService.authenticate(loginDTO);
            return ResponseEntity.ok(new LoginDTO(loginAutenticado));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Credenciais inválidas");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @GetMapping({"/session/{token}"})
    public ResponseEntity<SessionDTO> getSessionByToken(@PathVariable String token) {
        var userId = tokenService.getUserIdFromToken(token);
        var sessao = loginService.retornaSessao(userId);
        return ResponseEntity.ok(sessao);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LoginDTO> getById(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(loginService.getLoginById(id));
        } catch (EntityNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/{id}")
    public ResponseEntity<LoginDTO> update(@PathVariable String id, @RequestBody LoginDTO loginDTO) {
        try {
            return ResponseEntity.ok(loginService.updateLogin(Long.valueOf(id), loginDTO));
        } catch (EntityNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        try {
            loginService.deleteLogin(id);
            return ResponseEntity.noContent().build();
        } catch (EntityNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
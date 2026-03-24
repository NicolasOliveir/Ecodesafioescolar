package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.LoginDTO;
import com.pbr6.ecodesafio.dto.SessionDTO;
import com.pbr6.ecodesafio.enums.TipoUsuario;
import com.pbr6.ecodesafio.model.Login;
import com.pbr6.ecodesafio.repository.LoginRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.security.authentication.BadCredentialsException;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class LoginService {

    private final LoginRepository loginRepository;
    private final PasswordEncoder passwordEncoder;
    private final AlunoService alunoService;
    private final ProfessorService professorService;
    private final AdministradorService administradorService;
    private final GestorEscolaService gestorEscolaService;

    public Login authenticate(LoginDTO loginDTO) {
        Login login = loginRepository.findByEmail(loginDTO.getEmail());

        if (login == null || !passwordEncoder.matches(loginDTO.getSenha(), login.getSenha())) {
            throw new BadCredentialsException("Credenciais inválidas");
        }
        return login;
    }

    public SessionDTO retornaSessao(Long id){
        Login login = loginRepository.findById(id).orElseThrow();
        SessionDTO sessao = null;
        if(login.getRole() == TipoUsuario.ALUNO){
            sessao = alunoService.retornaAlunoPorLogin(id);
        }else if(login.getRole() == TipoUsuario.PROFESSOR){
            sessao = professorService.retornaSessaoProfessor(id);
        }else if(login.getRole() == TipoUsuario.ADMINISTRADOR){
            sessao = administradorService.retornaSessaoAdministrador(id);
        }else if(login.getRole() == TipoUsuario.GESTOR_ESCOLA){
            sessao= gestorEscolaService.retornaSessaoEscola(id);
        }
        return sessao;
    }

    public Login createLogin(String email, String perfil, String senhaProvisoria) {
        Login novoLogin = new Login();
        novoLogin.setEmail(email);
        novoLogin.setSenha(passwordEncoder.encode(senhaProvisoria));
        String matricula = "E-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        novoLogin.setMatricula(matricula);

        switch (perfil.toUpperCase()) {
            case "PROFESSOR":
                novoLogin.setRole(TipoUsuario.PROFESSOR);
                break;
            case "ADMINISTRADOR":
                novoLogin.setRole(TipoUsuario.ADMINISTRADOR);
                break;
            case "ESCOLA":
                novoLogin.setRole(TipoUsuario.GESTOR_ESCOLA);
                break;
            case "ALUNO":
            default:
                novoLogin.setRole(TipoUsuario.ALUNO);
                break;
        }

        return loginRepository.save(novoLogin);
    }

    public LoginDTO getLoginById(Long id) {
        return loginRepository.findById(id)
                .map(LoginDTO::new)
                .orElseThrow(() -> new EntityNotFoundException("Login não encontrado"));
    }

    public LoginDTO updateLogin(Long id, LoginDTO loginDTO) {
        Login login = loginRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Login não encontrado"));

        if (loginDTO.getEmail() != null && !loginDTO.getEmail().isEmpty()) {
            login.setEmail(loginDTO.getEmail());
        }
        if (loginDTO.getSenha() != null && !loginDTO.getSenha().isEmpty()) {
            login.setSenha(passwordEncoder.encode(loginDTO.getSenha()));
        }

        loginRepository.save(login);
        return new LoginDTO(login);
    }

    public void deleteLogin(Long id) {
        if (!loginRepository.existsById(id)) {
            throw new EntityNotFoundException("Login não encontrado");
        }
        loginRepository.deleteById(id);
    }
}
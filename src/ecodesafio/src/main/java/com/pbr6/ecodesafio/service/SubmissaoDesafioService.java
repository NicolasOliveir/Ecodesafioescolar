package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.SubmissaoDesafioDTO;
import com.pbr6.ecodesafio.model.*;
import com.pbr6.ecodesafio.repository.AlunoRepository;
import com.pbr6.ecodesafio.repository.DesafioRepository;
import com.pbr6.ecodesafio.repository.SubmissaoDesafioRepository;
import com.pbr6.ecodesafio.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SubmissaoDesafioService {
    private final SubmissaoDesafioRepository repository;
    private final UsuarioRepository usuarioRepository;
    private final DesafioRepository desafioRepository;
    private final AlunoRepository alunoRepository;
    private final SubmissaoDesafioRepository submissaoRepository;
    private final ConquistaService conquistaService;
    private final SubmissaoDesafioRepository submissaoDesafioRepository;

    @Transactional(readOnly = true)
    public List<SubmissaoDesafio> findAll() {
        return repository.findAllWithUsuarioAndDesafio();
    }

    @Transactional(readOnly = true)
    public SubmissaoDesafio findById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Transactional(readOnly = true)
    public List<SubmissaoDesafio> findByUsuarioId(Long usuarioId) {
        return repository.findByUsuarioId(usuarioId);
    }

    @Transactional
    public SubmissaoDesafio create(Long usuarioId, Long desafioId, MultipartFile file) throws IOException {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado"));
        Desafio desafio = desafioRepository.findById(desafioId)
                .orElseThrow(() -> new EntityNotFoundException("Desafio não encontrado"));

        SubmissaoDesafio submissao = new SubmissaoDesafio();
        submissao.setUsuario(usuario);
        submissao.setDesafio(desafio);
        submissao.setResposta(file.getBytes());
        submissao.setDataSubmissao(Instant.now());
        submissao.setStatus(false);
        submissao.setCorreta(null);

        return repository.save(submissao);
    }

    @Transactional
    public SubmissaoDesafio update(Long id, SubmissaoDesafioDTO submissaoDTO) {
        if (submissaoDTO.getCorreta()==true){
            SubmissaoDesafio sub = submissaoRepository.findById(id).orElseThrow();
            Aluno aluno = alunoRepository.findById(sub.getUsuario().getId_usuario()).orElseThrow();
            aluno.setPontosTotais(aluno.getPontosTotais() + sub.getDesafio().getPontos());
            valida(aluno.getId_usuario(), sub.getDesafio());
        }
        return repository.findById(id).map(existing -> {
            existing.setStatus(submissaoDTO.isStatus());
            existing.setCorreta(submissaoDTO.getCorreta());
            existing.setDataSubmissao(Instant.now());
            return repository.save(existing);
        }).orElseThrow(() -> new EntityNotFoundException("SubmissaoDesafio com id " + id + " não encontrada"));
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new EntityNotFoundException("SubmissaoDesafio com id " + id + " não encontrada");
        }
        repository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public byte[] getImagemSubmissao(Long id) {
        SubmissaoDesafio submissao = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("SubmissaoDesafio com id " + id + " não encontrada"));

        if (submissao.getResposta() == null) {
            throw new EntityNotFoundException("Submissao não contém imagem");
        }
        return submissao.getResposta();
    }


    public void valida(Long idUsuario, Desafio desafio){
        // 1. Verificar conquistas por pontos totais
        List<Conquista> conquistasPontos = conquistaService.verificarEDesbloquearConquistasPorPontos(idUsuario);

        // 2. Contar quantos desafios o aluno já completou
        Long desafiosCompletados = submissaoDesafioRepository.countCompletedByAlunoId(idUsuario);

        // 3. Verificar conquistas por número de desafios completados
        List<Conquista> conquistasDesafios = conquistaService.verificarConquistasDesafios(idUsuario, desafiosCompletados);

        List<Conquista> conquistasPerfeitas = conquistaService.verificarConquistasPontuacaoPerfeita(idUsuario);
    }
}
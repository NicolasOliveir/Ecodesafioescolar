package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.AlternativaQuizDTO;
import com.pbr6.ecodesafio.dto.BibliotecaVerdeDTO;
import com.pbr6.ecodesafio.model.Biblioteca_verde;
import com.pbr6.ecodesafio.repository.BibliotecaVerdeRepository;
import com.pbr6.ecodesafio.repository.EscolaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class BibliotecaVerdeService {
    @Autowired
    private BibliotecaVerdeRepository bibliotecaVerdeRepository;

    @Autowired
    private EscolaRepository EscolaRepository;

    public List<BibliotecaVerdeDTO> getAllBibliotecas() {
        return bibliotecaVerdeRepository.findAll().stream().map(BibliotecaVerdeDTO::new).toList();
    }

    public BibliotecaVerdeDTO getBibliotecaById(Long id) {
        return bibliotecaVerdeRepository.findById(id).map(BibliotecaVerdeDTO::new).orElse(null);
    }

    public Biblioteca_verde createBiblioteca(BibliotecaVerdeDTO bibliotecaVerde) {
        return bibliotecaVerdeRepository.save(new Biblioteca_verde(bibliotecaVerde));
    }

    public Biblioteca_verde updateBiblioteca(Long id, BibliotecaVerdeDTO bibliotecaVerdeDTO) {
        Biblioteca_verde bibliotecaVerdeat = bibliotecaVerdeRepository.findById(id).orElse(null);
        if (bibliotecaVerdeat != null) {
            bibliotecaVerdeat = atualizar(bibliotecaVerdeDTO, bibliotecaVerdeat);
        }
        return bibliotecaVerdeRepository.save(bibliotecaVerdeat);
    }

    public Biblioteca_verde atualizar(BibliotecaVerdeDTO bibliotecaVerdeDTO, Biblioteca_verde bibliotecaAt) {
//        if (bibliotecaVerdeDTO.getId_escola() != null)
//            bibliotecaAt.setId_escola(bibliotecaVerdeDTO.getId_escola());
        if (bibliotecaVerdeDTO.getTitulo() != null)
            bibliotecaAt.setTitulo(bibliotecaVerdeDTO.getTitulo());
        if (bibliotecaVerdeDTO.getDescricao() != null)
            bibliotecaAt.setDescricao(bibliotecaVerdeDTO.getDescricao());
        if (bibliotecaVerdeDTO.getTipo_conteudo() != null)
            bibliotecaAt.setTipo_conteudo(bibliotecaVerdeDTO.getTipo_conteudo());
        if (bibliotecaVerdeDTO.getUrl_conteudo() != null)
            bibliotecaAt.setUrl_conteudo(bibliotecaVerdeDTO.getUrl_conteudo());
        if (bibliotecaVerdeDTO.getTags() != null)
            bibliotecaAt.setTags(bibliotecaVerdeDTO.getTags());
        if (bibliotecaVerdeDTO.getPublico() != null)
            bibliotecaAt.setPublico(bibliotecaVerdeDTO.getPublico());
        if (bibliotecaVerdeDTO.getAtualizado_em() != null)
            bibliotecaAt.setAtualizado_em(Instant.now());

        return bibliotecaAt;
    }

    public void deleteBiblioteca(Long id) {
        bibliotecaVerdeRepository.deleteById(id);
    }
}
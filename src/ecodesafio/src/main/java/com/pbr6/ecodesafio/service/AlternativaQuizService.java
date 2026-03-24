package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.AlternativaQuizDTO;
import com.pbr6.ecodesafio.model.AlternativaQuiz;
import com.pbr6.ecodesafio.model.PerguntaQuiz;
import com.pbr6.ecodesafio.repository.AlternativaQuizRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class AlternativaQuizService {
    @Autowired
    private AlternativaQuizRepository alternativaQuizRepository;

    public List<AlternativaQuizDTO> getAllAlternativas() {
        return alternativaQuizRepository.findAll().stream().map(AlternativaQuizDTO::new).toList();    
    }

    public AlternativaQuiz createAlternativa(AlternativaQuiz alternativaQuiz){
        return alternativaQuizRepository.save(alternativaQuiz);
    }
    
    public void updateAlternativa(Long id, AlternativaQuizDTO alternativaQuizDTO) {
        AlternativaQuiz alternativaQuiz = alternativaQuizRepository.findById(id).orElse(null);
        if (alternativaQuiz != null) {
            alternativaQuiz.atualizar(alternativaQuizDTO);
        }
    }

    public void deleteAlternativa(Long id) {
        alternativaQuizRepository.deleteById(id);
    }

    public AlternativaQuizDTO getAlternativaById(Long id) {
        return alternativaQuizRepository.findById(id).map(AlternativaQuizDTO::new).orElse(null);
    }
}

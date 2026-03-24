package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.PerguntaQuizDTO;
import com.pbr6.ecodesafio.model.AlternativaQuiz;
import com.pbr6.ecodesafio.model.PerguntaQuiz;
import com.pbr6.ecodesafio.model.Quiz;
import com.pbr6.ecodesafio.repository.PerguntaQuizRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PerguntaQuizService {
    @Autowired
    private PerguntaQuizRepository perguntaQuizRepository;

    public List<PerguntaQuizDTO> getAllPerguntas() {
        return perguntaQuizRepository.findAll().stream().map(PerguntaQuizDTO::new).toList();    
    }

    public PerguntaQuiz createPergunta(PerguntaQuiz perguntaQuiz) {
        return perguntaQuizRepository.save(perguntaQuiz);

    }

    public void updatePergunta(Long id, PerguntaQuizDTO perguntaQuizDTO) {
        PerguntaQuiz perguntaQuiz = perguntaQuizRepository.findById(id).orElse(null);
        if (perguntaQuiz != null) {
            perguntaQuiz.atualizar(perguntaQuizDTO);
        }
    }

    public void deletePergunta(Long id) {
        perguntaQuizRepository.deleteById(id);
    }

    public PerguntaQuizDTO getPerguntaById(Long id) {
        return perguntaQuizRepository.findById(id).map(PerguntaQuizDTO::new).orElse(null);
    }
}

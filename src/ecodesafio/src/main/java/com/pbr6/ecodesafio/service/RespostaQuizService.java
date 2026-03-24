package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.RespostaQuizDTO;
import com.pbr6.ecodesafio.model.RespostaQuiz;
import com.pbr6.ecodesafio.repository.RespostaQuizRepository;   

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RespostaQuizService {
    @Autowired
    private RespostaQuizRepository respostaQuizRepository;
    
    public List<RespostaQuizDTO> getAllRespostas() {
        return respostaQuizRepository.findAll().stream().map(RespostaQuizDTO::new).toList();    
    }

    public void createResposta(RespostaQuizDTO respostaQuizDTO) {
        RespostaQuiz respostaQuiz = new RespostaQuiz(respostaQuizDTO);
        respostaQuizRepository.save(respostaQuiz);
    }

    public void updateResposta(Long id, RespostaQuizDTO respostaQuizDTO) {
        RespostaQuiz respostaQuiz = respostaQuizRepository.findById(id).orElse(null);
        if (respostaQuiz != null) {
            respostaQuiz.atualizar(respostaQuizDTO);
        }
    }

    public void deleteResposta(Long id) {
        respostaQuizRepository.deleteById(id);
    }

    public RespostaQuizDTO getRespostaById(Long id) {
        return respostaQuizRepository.findById(id).map(RespostaQuizDTO::new).orElse(null);
    }

}


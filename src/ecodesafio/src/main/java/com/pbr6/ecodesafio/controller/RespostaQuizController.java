package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.RespostaQuizDTO;
import com.pbr6.ecodesafio.service.RespostaQuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/respostas")
public class RespostaQuizController {
    @Autowired
    private RespostaQuizService respostaQuizService;

    @GetMapping
    public List<RespostaQuizDTO> getAllRespostas() {
        return respostaQuizService.getAllRespostas();
    }

    @GetMapping("/{id}")
    public RespostaQuizDTO getRespostaById(@PathVariable Long id) {
        return respostaQuizService.getRespostaById(id);
    }

    @PostMapping
    public void createResposta(@RequestBody RespostaQuizDTO respostaQuizDTO) {
        respostaQuizService.createResposta(respostaQuizDTO);
    }

    @PutMapping("/{id}")
    public void updateResposta(@PathVariable Long id, @RequestBody RespostaQuizDTO respostaQuizDTO) {
        respostaQuizService.updateResposta(id, respostaQuizDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteResposta(@PathVariable Long id) {
        respostaQuizService.deleteResposta(id);
    }
}

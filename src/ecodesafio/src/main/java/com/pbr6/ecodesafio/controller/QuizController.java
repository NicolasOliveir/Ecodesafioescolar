package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.QuizAIRequestDTO;
import com.pbr6.ecodesafio.dto.QuizDTO;
import com.pbr6.ecodesafio.dto.QuizResultDTO;
import com.pbr6.ecodesafio.dto.SubmitQuizRequest;
import com.pbr6.ecodesafio.service.QuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;


@RestController
@RequestMapping("/quizzes")
public class QuizController {
    @Autowired
    private QuizService quizService;

    @GetMapping
    public ResponseEntity<List<QuizDTO>> getAllQuizzes() {
        return ResponseEntity.ok(quizService.getAllQuizzes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuizDTO> getQuizById(@PathVariable Long id) {
        QuizDTO quiz = quizService.getQuizById(id);
        if (quiz != null) {
            return ResponseEntity.ok(quiz);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/turma")
    public List<QuizDTO> getQuizzesByTurma(@RequestParam("turmaIds") List<Long> turmaIds){
        return quizService.getQuizzesByTurma(turmaIds);
    }

    @PostMapping
    public ResponseEntity<QuizDTO> createQuiz(@RequestBody QuizDTO quizDTO) {
        QuizDTO created = quizService.createQuiz(quizDTO);
        return ResponseEntity.ok(created);
    }

    @PostMapping("/submit")
    public ResponseEntity<QuizResultDTO> submitQuiz(
            @RequestBody SubmitQuizRequest request
    ) {
        QuizResultDTO result = quizService.submitQuiz(request.getUserId(), request);
        return ResponseEntity.ok(result);
    }

    @PostMapping("/generate-ai")
    public ResponseEntity<QuizDTO> gerarQuizComIA(
            @RequestBody QuizAIRequestDTO request,
            @RequestParam(required = false) Long turmaId
    ) {
        try {
            QuizDTO quiz = quizService.gerarQuizComIA(request, turmaId);
            return ResponseEntity.ok(quiz);
        } catch (IllegalStateException e) {
            return ResponseEntity.status(503).build(); // Service Unavailable
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<QuizDTO> updateQuiz(@PathVariable Long id, @RequestBody QuizDTO quizDTO) {
        QuizDTO updated = quizService.updateQuiz(id, quizDTO);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteQuiz(@PathVariable Long id) {
        quizService.deleteQuiz(id);
        return ResponseEntity.noContent().build();
    }

}

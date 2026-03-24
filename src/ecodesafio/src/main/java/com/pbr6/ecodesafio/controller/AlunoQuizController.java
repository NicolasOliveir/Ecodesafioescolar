package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.AlunoQuizDTO;
import com.pbr6.ecodesafio.dto.AlunoRespostaDTO;
import com.pbr6.ecodesafio.dto.QuizResultadosProfessorDTO;
import com.pbr6.ecodesafio.dto.QuizResultadosProfessorDTO;
import com.pbr6.ecodesafio.service.AlunoQuizService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/aluno-quiz")
public class AlunoQuizController {

    @Autowired
    private AlunoQuizService alunoQuizService;

    /**
     * Retorna todos os quizzes disponíveis (PENDING e IN_PROGRESS) de um aluno
     * @param alunoId ID do aluno
     * @return Lista de quizzes disponíveis
     */
    @GetMapping("/disponiveis/{alunoId}")
    public ResponseEntity<List<AlunoQuizDTO>> getQuizzesDisponiveis(@PathVariable Long alunoId) {
        List<AlunoQuizDTO> quizzes = alunoQuizService.getQuizzesDisponiveis(alunoId);
        return ResponseEntity.ok(quizzes);
    }

    /**
     * Retorna todos os quizzes concluídos (COMPLETED) de um aluno
     * @param alunoId ID do aluno
     * @return Lista de quizzes concluídos
     */
    @GetMapping("/concluidos/{alunoId}")
    public ResponseEntity<List<AlunoQuizDTO>> getQuizzesConcluidos(@PathVariable Long alunoId) {
        List<AlunoQuizDTO> quizzes = alunoQuizService.getQuizzesConcluidos(alunoId);
        return ResponseEntity.ok(quizzes);
    }

    /**
     * Retorna todos os quizzes (disponíveis e concluídos) de um aluno
     * @param alunoId ID do aluno
     * @return Lista de todos os quizzes
     */
    @GetMapping("/{alunoId}")
    public ResponseEntity<Map<String, Object>> getTodosQuizzes(@PathVariable Long alunoId) {
        List<AlunoQuizDTO> disponiveis = alunoQuizService.getQuizzesDisponiveis(alunoId);
        List<AlunoQuizDTO> concluidos = alunoQuizService.getQuizzesConcluidos(alunoId);

        Map<String, Object> response = new HashMap<>();
        response.put("disponiveis", disponiveis);
        response.put("concluidos", concluidos);
        response.put("totalDisponiveis", disponiveis.size());
        response.put("totalConcluidos", concluidos.size());

        return ResponseEntity.ok(response);
    }

    /**
     * Retorna o status de um quiz específico para um aluno
     * @param alunoId ID do aluno
     * @param quizId ID do quiz
     * @return Status do quiz
     */
    @GetMapping("/status/{alunoId}/{quizId}")
    public ResponseEntity<AlunoQuizDTO> getQuizStatus(
            @PathVariable Long alunoId,
            @PathVariable Long quizId) {
        AlunoQuizDTO status = alunoQuizService.getAlunoQuizStatus(alunoId, quizId);
        return ResponseEntity.ok(status);
    }

    /**
     * Inicia um quiz para um aluno (muda status de PENDING para IN_PROGRESS)
     * @param alunoId ID do aluno
     * @param quizId ID do quiz
     * @return Resposta de sucesso
     */
    @PostMapping("/iniciar/{alunoId}/{quizId}")
    public ResponseEntity<Map<String, String>> iniciarQuiz(
            @PathVariable Long alunoId,
            @PathVariable Long quizId) {
        alunoQuizService.iniciarQuiz(alunoId, quizId);

        Map<String, String> response = new HashMap<>();
        response.put("mensagem", "Quiz iniciado com sucesso");
        response.put("status", "IN_PROGRESS");

        return ResponseEntity.ok(response);
    }

    /**
     * Retorna os resultados de um quiz para a visão do professor
     * Inclui todos os alunos alocados, suas pontuações e estatísticas gerais
     * @param quizId ID do quiz
     * @return Resultados do quiz
     */
    @GetMapping("/resultados/{quizId}")
    public ResponseEntity<QuizResultadosProfessorDTO> getResultadosQuiz(@PathVariable Long quizId) {
        QuizResultadosProfessorDTO resultados = alunoQuizService.getResultadosQuizParaProfessor(quizId);
        return ResponseEntity.ok(resultados);
    }

    @GetMapping("/resultados/{quizId}/{alunoId}")
    public ResponseEntity<AlunoRespostaDTO> getResultadosQuizAluno(@PathVariable Long quizId, @PathVariable Long alunoId){
        var resultados = alunoQuizService.getResultadosQuizDeAluno(quizId, alunoId);
        return ResponseEntity.ok(resultados);
    }
}

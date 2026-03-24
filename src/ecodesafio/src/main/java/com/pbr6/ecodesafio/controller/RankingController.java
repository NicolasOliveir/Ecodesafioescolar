package com.pbr6.ecodesafio.controller;

import com.pbr6.ecodesafio.dto.RankingDTO;
import com.pbr6.ecodesafio.service.RankingService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/ranking")
public class RankingController {

  private final RankingService rankingService;

    public RankingController(RankingService rankingService) {
        this.rankingService = rankingService;
    }

    @GetMapping("/{idProfessor}")
    public List<RankingDTO> getRanking(@PathVariable Long idProfessor) {
        return rankingService.rankingGeral(idProfessor);
    }

    @GetMapping("/turma/{idTurma}")
    public List<RankingDTO> getRankingTurma (@PathVariable Long idTurma){
        return rankingService.rankingTurma(idTurma);
    }

    @GetMapping("/posicao/{idUsuario}/{idTurma}")
    public Long getPosicao(@PathVariable Long idUsuario, @PathVariable Long idTurma) {
        return rankingService.getPosicaoUsuario(idUsuario, idTurma);
    }
}

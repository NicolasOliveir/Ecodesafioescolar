package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.RankingDTO;
import com.pbr6.ecodesafio.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RankingService {

    private final UsuarioRepository usuarioRepository;
    private final TurmaService turmaService;

    public RankingService(UsuarioRepository usuarioRepository, TurmaService turmaService) {
        this.usuarioRepository = usuarioRepository;
        this.turmaService = turmaService;
    }

    public List<RankingDTO> rankingGeral(Long id_professor){
        List<Long> turmasIds = turmaService.getAllTurmasByProfessor(id_professor);
        return calcularPosicoes(usuarioRepository.rankingGeral(turmasIds));
    }

    public List<RankingDTO> rankingTurma(Long idTurma) {
        return calcularPosicoes(usuarioRepository.rankingGeral(List.of(idTurma)));
    }

    /**
     * Calcula as posições dos usuários no ranking
     * Considera empates: usuários com mesma pontuação recebem a mesma posição
     * @param rankings Lista de RankingDTO já ordenada por pontos (DESC)
     * @return Lista com as posições calculadas
     */
    private List<RankingDTO> calcularPosicoes(List<RankingDTO> rankings) {
        if (rankings == null || rankings.isEmpty()) {
            return rankings;
        }

        Long posicaoAtual = 1L;
        Long pontosAnterior = null;

        for (int i = 0; i < rankings.size(); i++) {
            RankingDTO ranking = rankings.get(i);
            Long pontosAtuais = ranking.getPoints();

            // Se os pontos mudaram, atualiza a posição
            if (pontosAnterior != null && !pontosAtuais.equals(pontosAnterior)) {
                posicaoAtual = (long) (i + 1);
            }

            ranking.setPosicao(posicaoAtual);
            pontosAnterior = pontosAtuais;
        }

        return rankings;
    }

    public Long getPosicaoUsuario(Long idUsuario, Long idTurma) {
        if (idUsuario == null || idTurma == null) {
            return null;
        }

        List<RankingDTO> rankings = rankingTurma(idTurma);

        return rankings.stream()
                .filter(ranking -> ranking.getId().equals(idUsuario))
                .map(RankingDTO::getPosicao)
                .findFirst()
                .orElse(null);
    }
}

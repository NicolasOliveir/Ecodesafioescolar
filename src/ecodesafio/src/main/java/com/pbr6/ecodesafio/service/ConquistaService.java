package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.enums.StatusQuiz;
import com.pbr6.ecodesafio.model.Aluno;
import com.pbr6.ecodesafio.model.AlunoConquista;
import com.pbr6.ecodesafio.model.Conquista;
import com.pbr6.ecodesafio.repository.*;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Serviço responsável pelo gerenciamento de conquistas dos alunos. Verifica e desbloqueia
 * conquistas automaticamente quando critérios são atingidos.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class ConquistaService {

  private final ConquistaRepository conquistaRepository;
  private final AlunoConquistaRepository alunoConquistaRepository;
  private final AlunoRepository alunoRepository;
  private final AlunoQuizRepository alunoQuizRepository;
  private final AlunoQuizRepository alunoDesafioRepository;
  private final SubmissaoDesafioRepository submissaoDesafioRepository;

  @Transactional
  public List<Conquista> verificarEDesbloquearConquistasPorPontos(Long alunoId) {
    log.info("Verificando conquistas por pontos para aluno ID: {}", alunoId);

    // Buscar o aluno
    Aluno aluno =
        alunoRepository
            .findById(alunoId)
            .orElseThrow(() -> new EntityNotFoundException("Aluno não encontrado"));

    Long pontosTotais = aluno.getPontosTotais();
    log.debug("Aluno {} possui {} pontos totais", alunoId, pontosTotais);

    // Buscar todas as conquistas do tipo PONTOS_TOTAIS que o aluno pode desbloquear
    List<Conquista> conquistasDisponiveis =
        conquistaRepository.findConquistasDisponiveisPorPontos(pontosTotais);

    List<Conquista> conquistasDesbloqueadas = new ArrayList<>();

    for (Conquista conquista : conquistasDisponiveis) {
      // Verificar se o aluno já possui esta conquista
      boolean jaDesbloqueada =
          alunoConquistaRepository.existsByAlunoIdUsuarioAndConquistaId(alunoId, conquista.getId());

      if (!jaDesbloqueada) {
        // Desbloquear a conquista
        AlunoConquista alunoConquista = new AlunoConquista();
        alunoConquista.setAluno(aluno);
        alunoConquista.setConquista(conquista);
        alunoConquista.setDesbloqueadaEm(Instant.now());
        alunoConquista.setValorAoDesbloquear(pontosTotais);
        alunoConquista.setVisualizada(false);

        alunoConquistaRepository.save(alunoConquista);
        conquistasDesbloqueadas.add(conquista);

        log.info("🏆 Conquista '{}' desbloqueada para aluno ID: {}", conquista.getNome(), alunoId);
      }
    }

    return conquistasDesbloqueadas;
  }

  @Transactional
  public List<Conquista> verificarConquistasDesafios(Long alunoId, Long desafiosCompletados) {
    log.info(
        "Verificando conquistas de desafios para aluno ID: {} ({} desafios)",
        alunoId,
        desafiosCompletados);

    Aluno aluno =
        alunoRepository
            .findById(alunoId)
            .orElseThrow(() -> new EntityNotFoundException("Aluno não encontrado"));

    List<Conquista> conquistasDisponiveis =
        conquistaRepository.findByTipoAndAtivaTrue(Conquista.TipoConquista.DESAFIOS_COMPLETADOS);

    List<Conquista> conquistasDesbloqueadas = new ArrayList<>();

    for (Conquista conquista : conquistasDisponiveis) {
      if (desafiosCompletados >= conquista.getValorNecessario()) {
        boolean jaDesbloqueada =
            alunoConquistaRepository.existsByAlunoIdUsuarioAndConquistaId(
                alunoId, conquista.getId());

        if (!jaDesbloqueada) {
          AlunoConquista alunoConquista = new AlunoConquista();
          alunoConquista.setAluno(aluno);
          alunoConquista.setConquista(conquista);
          alunoConquista.setDesbloqueadaEm(Instant.now());
          alunoConquista.setValorAoDesbloquear(desafiosCompletados);
          alunoConquista.setVisualizada(false);

          alunoConquistaRepository.save(alunoConquista);
          conquistasDesbloqueadas.add(conquista);

          log.info(
              "🏆 Conquista '{}' desbloqueada para aluno ID: {}", conquista.getNome(), alunoId);
        }
      }
    }

    return conquistasDesbloqueadas;
  }

  @Transactional
  public List<Conquista> verificarConquistasQuizzes(Long alunoId, Long quizzesCompletados) {
    log.info(
        "Verificando conquistas de quizzes para aluno ID: {} ({} quizzes)",
        alunoId,
        quizzesCompletados);

    Aluno aluno =
        alunoRepository
            .findById(alunoId)
            .orElseThrow(() -> new EntityNotFoundException("Aluno não encontrado"));

    List<Conquista> conquistasDisponiveis =
        conquistaRepository.findByTipoAndAtivaTrue(Conquista.TipoConquista.QUIZZES_COMPLETADOS);

    List<Conquista> conquistasDesbloqueadas = new ArrayList<>();

    for (Conquista conquista : conquistasDisponiveis) {
      if (quizzesCompletados >= conquista.getValorNecessario()) {
        boolean jaDesbloqueada =
            alunoConquistaRepository.existsByAlunoIdUsuarioAndConquistaId(
                alunoId, conquista.getId());

        if (!jaDesbloqueada) {
          AlunoConquista alunoConquista = new AlunoConquista();
          alunoConquista.setAluno(aluno);
          alunoConquista.setConquista(conquista);
          alunoConquista.setDesbloqueadaEm(Instant.now());
          alunoConquista.setValorAoDesbloquear(quizzesCompletados);
          alunoConquista.setVisualizada(false);

          alunoConquistaRepository.save(alunoConquista);
          conquistasDesbloqueadas.add(conquista);

          log.info(
              "🏆 Conquista '{}' desbloqueada para aluno ID: {}", conquista.getNome(), alunoId);
        }
      }
    }

    return conquistasDesbloqueadas;
  }

  public List<AlunoConquista> getConquistasDoAluno(Long alunoId) {
    return alunoConquistaRepository.findByAlunoId(alunoId);
  }

  public List<AlunoConquista> getConquistasNaoVisualizadas(Long alunoId) {
    return alunoConquistaRepository.findConquistasNaoVisualizadas(alunoId);
  }

  @Transactional
  public List<Conquista> verificarConquistasPontuacaoPerfeita(Long alunoId) {
    log.info("Verificando conquistas de pontuação perfeita para aluno ID: {}", alunoId);

    Aluno aluno =
        alunoRepository
            .findById(alunoId)
            .orElseThrow(() -> new EntityNotFoundException("Aluno não encontrado"));

    // Contar quantas pontuações perfeitas o aluno já teve
    Long pontuacoesPerfeitasQuiz = alunoQuizRepository.countPontuacoesPerfeitas(alunoId);
    Long pontuacoesPerfeitasDesafio = alunoDesafioRepository.countPontuacoesPerfeitas(alunoId);
    Long totalPontuacoesPerfeitas = pontuacoesPerfeitasQuiz + pontuacoesPerfeitasDesafio;

    List<Conquista> conquistasDisponiveis =
        conquistaRepository.findByTipoAndAtivaTrue(Conquista.TipoConquista.PONTUACAO_PERFEITA);

    List<Conquista> conquistasDesbloqueadas = new ArrayList<>();

    for (Conquista conquista : conquistasDisponiveis) {
      if (totalPontuacoesPerfeitas >= conquista.getValorNecessario()) {
        boolean jaDesbloqueada =
            alunoConquistaRepository.existsByAlunoIdUsuarioAndConquistaId(
                alunoId, conquista.getId());

        if (!jaDesbloqueada) {
          AlunoConquista alunoConquista = new AlunoConquista();
          alunoConquista.setAluno(aluno);
          alunoConquista.setConquista(conquista);
          alunoConquista.setDesbloqueadaEm(Instant.now());
          alunoConquista.setValorAoDesbloquear(totalPontuacoesPerfeitas);
          alunoConquista.setVisualizada(false);

          alunoConquistaRepository.save(alunoConquista);
          conquistasDesbloqueadas.add(conquista);

          log.info(
              "🏆 Conquista '{}' desbloqueada para aluno ID: {}", conquista.getNome(), alunoId);
        }
      }
    }

    return conquistasDesbloqueadas;
  }

  @Transactional
  public List<Conquista> verificarTodasConquistas(Long alunoId) {
    log.info("Verificando TODAS as conquistas para aluno ID: {}", alunoId);

    List<Conquista> todasDesbloqueadas = new ArrayList<>();

    // Verificar por pontos
    todasDesbloqueadas.addAll(verificarEDesbloquearConquistasPorPontos(alunoId));

    // Verificar por quizzes
    Long quizzesCompletados =
        alunoQuizRepository.countByAlunoIdAndStatus(alunoId, StatusQuiz.COMPLETED);
    todasDesbloqueadas.addAll(verificarConquistasQuizzes(alunoId, quizzesCompletados));

    // Verificar por desafios
    Long desafiosCompletados = submissaoDesafioRepository.countCompletedByAlunoId(alunoId);
    todasDesbloqueadas.addAll(verificarConquistasDesafios(alunoId, desafiosCompletados));

    // Verificar pontuações perfeitas
    todasDesbloqueadas.addAll(verificarConquistasPontuacaoPerfeita(alunoId));

    return todasDesbloqueadas;
  }

  @Transactional
  public void marcarComoVisualizada(Long id, List<Long> alunoConquistaId) {
    alunoConquistaId.forEach(
        a -> {
          AlunoConquista alunoConquista =
              alunoConquistaRepository
                  .findByAlunoIdUsuarioAndConquistaId(id,a)
                  .orElseThrow(
                      () -> new EntityNotFoundException("Conquista do aluno não encontrada"));

          alunoConquista.setVisualizada(true);
          alunoConquistaRepository.save(alunoConquista);
        });
  }

  @Transactional
  public Conquista criarConquista(Conquista conquista) {
    conquista.setCriadoEm(Instant.now());
    return conquistaRepository.save(conquista);
  }

  public List<Conquista> listarTodasConquistas() {
    return conquistaRepository.findAll();
  }

  public ConquistaStats getEstatisticasConquistas(Long alunoId) {
    long conquistasDesbloqueadas = alunoConquistaRepository.countByAlunoIdUsuario(alunoId);
    long totalConquistas = conquistaRepository.count();

    return new ConquistaStats(conquistasDesbloqueadas, totalConquistas);
  }

  public record ConquistaStats(long desbloqueadas, long total) {
    public double percentual() {
      return total > 0 ? (desbloqueadas * 100.0 / total) : 0.0;
    }
  }
}

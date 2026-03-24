package com.pbr6.ecodesafio.service;

import com.pbr6.ecodesafio.dto.DesafioAIRequestDTO;
import com.pbr6.ecodesafio.dto.DesafioAIResponseDTO;
import com.pbr6.ecodesafio.dto.DesafioDTO;
import com.pbr6.ecodesafio.model.Desafio;
import com.pbr6.ecodesafio.model.Turma;
import com.pbr6.ecodesafio.repository.DesafioRepository;
import com.pbr6.ecodesafio.repository.TurmaRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class DesafioService {
  private final DesafioRepository desafioRepository;
  private final OpenAiService openAiService;
  private final TurmaService turmaService;

  @Autowired
  private TurmaRepository turmaRepository;

  public DesafioService(DesafioRepository desafioRepository, OpenAiService openAiService, TurmaService turmaService) {
    this.desafioRepository = desafioRepository;
    this.openAiService = openAiService;
      this.turmaService = turmaService;
  }

  public List<DesafioDTO> retornaTodosDesafios() {
    return desafioRepository.findAll().stream().map(DesafioDTO::new).toList();
  }

  public DesafioDTO retornaDesafioPorId(Long id) {
    return desafioRepository.findById(id).map(DesafioDTO::new)
            .orElseThrow(() -> new EntityNotFoundException("Desafio não encontrado"));
  }

  @Transactional
  public Desafio criaDesafio(DesafioDTO desafioDto) {
    Desafio novoDesafio = new Desafio(desafioDto);
    novoDesafio.setCriado_em(Instant.now());
    novoDesafio.setAtualizado_em(Instant.now());

    if (desafioDto.getTurma_id() != null && !desafioDto.getTurma_id().isEmpty()) {
      List<Turma> turmas = turmaRepository.findAllById(desafioDto.getTurma_id());
      novoDesafio.setTurmas(turmas);
    }

    // SALVAR PRIMEIRO o desafio antes de alocar aos alunos
    Desafio desafioSalvo = desafioRepository.save(novoDesafio);

    // DEPOIS alocar alunos para cada turma
    if (desafioDto.getTurma_id() != null && !desafioDto.getTurma_id().isEmpty()) {
      for (Long turmaId : desafioDto.getTurma_id()) {
        turmaService.alocaAlunosDesafio(turmaId, desafioSalvo);
      }
    }

    return desafioSalvo;
  }

  @Transactional
  public DesafioDTO gerarDesafioComIA(DesafioAIRequestDTO request, Long turmaId) {
    // Gera o desafio usando ChatGPT
    DesafioAIResponseDTO aiResponse = openAiService.gerarDesafio(request);

    // Converte a resposta da IA para DesafioDTO
    DesafioDTO desafioDTO = new DesafioDTO();
    desafioDTO.setTitulo(aiResponse.getTitulo());
    desafioDTO.setDescricao(aiResponse.getDescricao());
    desafioDTO.setInstrucoes(aiResponse.getInstrucoes());
    desafioDTO.setPontos(aiResponse.getPontos());
    desafioDTO.setTipo_evidencia(aiResponse.getTipo_evidencia());
    desafioDTO.setCriadoPorIa(true);
    desafioDTO.setStatus("ATIVO");
    desafioDTO.setCriado_em(Instant.now());
    desafioDTO.setAtualizado_em(Instant.now());

    // Cria o desafio no banco de dados
    Desafio desafio = new Desafio(desafioDTO);

    // Suportar uma única turma (para compatibilidade com código legado)
    if (turmaId != null) {
      List<Turma> turmas = List.of(turmaRepository.findById(turmaId)
              .orElseThrow(() -> new EntityNotFoundException("Turma não encontrada")));
      desafio.setTurmas(turmas);
    }

    return new DesafioDTO(desafio);
  }

  @Transactional
  public void deletarDesafio(Long id) {
    // Verificar se o desafio existe
    if (!desafioRepository.existsById(id)) {
      throw new EntityNotFoundException("Desafio não encontrado");
    }

    // 1. Deletar associações com usuários (tabela usuario_desafio)
    desafioRepository.deleteUsuarioDesafioAssociations(id);

    // 2. Deletar associações com turmas (tabela desafio_turma)
    desafioRepository.deleteDesafioTurmaAssociations(id);

    // 3. Agora pode deletar o desafio (as submissões serão deletadas em cascata pelo @OneToMany)
    desafioRepository.deleteById(id);
  }

  public DesafioDTO atualizarDesafio(Long id, DesafioDTO desafioDto) {
    Desafio desafioExistente = desafioRepository.findById(id)
            .orElseThrow(() -> new EntityNotFoundException("Desafio não encontrado"));
    desafioExistente.atualizaDesafio(desafioDto);
    desafioRepository.save(desafioExistente);
    return new DesafioDTO(desafioExistente);
  }

    public List<DesafioDTO> retornaTodosDesafiosUsuario(Long idUsuario) {
      var desafios = desafioRepository.findAllByUsuarios_Id(idUsuario);
      return desafios.stream().map(DesafioDTO::new).toList();
    }

    /**
     * Retorna todos os desafios associados a uma lista de turmas.
     *
     * @param turmas Lista de IDs das turmas
     * @return Lista de DTOs dos desafios encontrados
     */
    public List<DesafioDTO> retornaDesafiosPorTurmas(List<Long> turmas) {
      if (turmas == null || turmas.isEmpty()) {
        return List.of();
      }
      var desafios = desafioRepository.findAllByTurmas_IdIn(turmas);
      return desafios.stream().map(DesafioDTO::new).toList();
    }
}

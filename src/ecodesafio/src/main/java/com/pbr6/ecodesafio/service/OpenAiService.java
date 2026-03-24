package com.pbr6.ecodesafio.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.pbr6.ecodesafio.dto.DesafioAIRequestDTO;
import com.pbr6.ecodesafio.dto.DesafioAIResponseDTO;
import com.pbr6.ecodesafio.dto.QuizAIRequestDTO;
import com.pbr6.ecodesafio.dto.QuizAIResponseDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

@Service
public class OpenAiService {

    @Value("${ecodesafio.openai.api-key:#{null}}")
    private String apiKey;

    private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Gera um quiz educacional sobre sustentabilidade usando ChatGPT
     */
    public QuizAIResponseDTO gerarQuiz(QuizAIRequestDTO request) {
        if (apiKey == null || apiKey.isBlank() || apiKey.equals("QUALQUER")) {
            throw new IllegalStateException("OpenAI API key not configured. Set OPENAI_API_KEY environment variable.");
        }

        int numeroPerguntas = request.getNumeroPerguntas() != null ? request.getNumeroPerguntas() : 5;

        String prompt = construirPromptQuiz(request.getTema(), request.getNivelEnsino(),
                                            request.getDificuldade(), numeroPerguntas);

        String rawResponse = chamarChatGPT(prompt, "quiz");
        return processarRespostaQuiz(rawResponse);
    }

    /**
     * Gera um desafio educacional sobre sustentabilidade usando ChatGPT
     */
    public DesafioAIResponseDTO gerarDesafio(DesafioAIRequestDTO request) {
        if (apiKey == null || apiKey.isBlank() || apiKey.equals("QUALQUER")) {
            throw new IllegalStateException("OpenAI API key not configured. Set OPENAI_API_KEY environment variable.");
        }

        String prompt = construirPromptDesafio(request.getTema(), request.getNivelEnsino(),
                                               request.getDificuldade(), request.getTipoEvidencia());

        String rawResponse = chamarChatGPT(prompt, "desafio");
        return processarRespostaDesafio(rawResponse);
    }

    /**
     * Constrói o prompt para geração de quiz
     */
    private String construirPromptQuiz(String tema, String nivelEnsino, String dificuldade, int numeroPerguntas) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("Crie um quiz educacional sobre sustentabilidade e meio ambiente");

        if (tema != null && !tema.isBlank()) {
            prompt.append(" com foco em: ").append(tema);
        }

        if (nivelEnsino != null && !nivelEnsino.isBlank()) {
            prompt.append(". Nível de ensino: ").append(nivelEnsino);
        }

        if (dificuldade != null && !dificuldade.isBlank()) {
            prompt.append(". Dificuldade: ").append(dificuldade);
        }

        prompt.append(".\n\n");
        prompt.append("O quiz deve ter ").append(numeroPerguntas).append(" perguntas de múltipla escolha.\n");
        prompt.append("Cada pergunta deve ter 4 alternativas, sendo apenas 1 correta.\n\n");
        prompt.append("Retorne APENAS um JSON válido no seguinte formato:\n");
        prompt.append("{\n");
        prompt.append("  \"titulo\": \"Título do Quiz\",\n");
        prompt.append("  \"descricao\": \"Descrição breve do quiz\",\n");
        prompt.append("  \"pontos\": 100,\n");
        prompt.append("  \"perguntas\": [\n");
        prompt.append("    {\n");
        prompt.append("      \"enunciado\": \"Texto da pergunta\",\n");
        prompt.append("      \"tipo\": \"multipla_escolha\",\n");
        prompt.append("      \"ordem\": 1,\n");
        prompt.append("      \"alternativas\": [\n");
        prompt.append("        {\"texto\": \"Alternativa A\", \"correta\": false, \"ordem\": 1},\n");
        prompt.append("        {\"texto\": \"Alternativa B\", \"correta\": true, \"ordem\": 2},\n");
        prompt.append("        {\"texto\": \"Alternativa C\", \"correta\": false, \"ordem\": 3},\n");
        prompt.append("        {\"texto\": \"Alternativa D\", \"correta\": false, \"ordem\": 4}\n");
        prompt.append("      ]\n");
        prompt.append("    }\n");
        prompt.append("  ]\n");
        prompt.append("}\n\n");
        prompt.append("IMPORTANTE: Retorne APENAS o JSON, sem nenhum texto adicional antes ou depois.");

        return prompt.toString();
    }

    /**
     * Constrói o prompt para geração de desafio
     */
    private String construirPromptDesafio(String tema, String nivelEnsino, String dificuldade, String tipoEvidencia) {
        StringBuilder prompt = new StringBuilder();
        prompt.append("Crie um desafio educacional prático sobre sustentabilidade e meio ambiente");

        if (tema != null && !tema.isBlank()) {
            prompt.append(" com foco em: ").append(tema);
        }

        if (nivelEnsino != null && !nivelEnsino.isBlank()) {
            prompt.append(". Nível de ensino: ").append(nivelEnsino);
        }

        if (dificuldade != null && !dificuldade.isBlank()) {
            prompt.append(". Dificuldade: ").append(dificuldade);
        }

        prompt.append(".\n\n");
        prompt.append("O desafio deve ser algo que os alunos possam realizar e documentar");

        if (tipoEvidencia != null && !tipoEvidencia.isBlank()) {
            prompt.append(" através de: ").append(tipoEvidencia);
        }

        prompt.append(".\n\n");
        prompt.append("Retorne APENAS um JSON válido no seguinte formato:\n");
        prompt.append("{\n");
        prompt.append("  \"titulo\": \"Título do Desafio\",\n");
        prompt.append("  \"descricao\": \"Descrição detalhada do desafio\",\n");
        prompt.append("  \"instrucoes\": \"Instruções passo a passo de como realizar o desafio\",\n");
        prompt.append("  \"pontos\": 150,\n");
        prompt.append("  \"tipo_evidencia\": \"").append(tipoEvidencia != null ? tipoEvidencia : "foto").append("\"\n");
        prompt.append("}\n\n");
        prompt.append("IMPORTANTE: Retorne APENAS o JSON, sem nenhum texto adicional antes ou depois.");

        return prompt.toString();
    }

    /**
     * Faz a chamada para a API do ChatGPT
     */
    private String chamarChatGPT(String prompt, String tipo) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            String url = "https://api.openai.com/v1/chat/completions";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(apiKey);

            String systemMessage = tipo.equals("quiz")
                ? "Você é um especialista em criar quizzes educacionais sobre sustentabilidade e meio ambiente. Sempre retorne apenas JSON válido, sem nenhum texto adicional."
                : "Você é um especialista em criar desafios educacionais práticos sobre sustentabilidade e meio ambiente. Sempre retorne apenas JSON válido, sem nenhum texto adicional.";

            String body = """
                {
                  "model": "gpt-3.5-turbo",
                  "messages": [
                    {
                      "role": "system",
                      "content": "%s"
                    },
                    {
                      "role": "user",
                      "content": "%s"
                    }
                  ],
                  "temperature": 0.7
                }
                """.formatted(systemMessage, prompt.replace("\"", "\\\"").replace("\n", "\\n"));

            HttpEntity<String> request = new HttpEntity<>(body, headers);

            ResponseEntity<String> response = restTemplate.exchange(
                    url,
                    HttpMethod.POST,
                    request,
                    String.class
            );

            if (!response.getStatusCode().is2xxSuccessful()) {
                throw new RuntimeException("OpenAI API returned status: " + response.getStatusCode());
            }

            return response.getBody();

        } catch (HttpClientErrorException e) {
            throw new RuntimeException("OpenAI API error: " + e.getStatusCode() + " - " + e.getResponseBodyAsString());
        } catch (Exception e) {
            throw new RuntimeException("Failed to call OpenAI API: " + e.getMessage(), e);
        }
    }

    /**
     * Processa a resposta da API e extrai o JSON do quiz
     */
    private QuizAIResponseDTO processarRespostaQuiz(String rawResponse) {
        try {
            JsonNode root = objectMapper.readTree(rawResponse);
            String content = root.path("choices").get(0).path("message").path("content").asText();

            // Remove possíveis markdown code blocks
            content = content.replaceAll("```json\\s*", "").replaceAll("```\\s*", "").trim();

            return objectMapper.readValue(content, QuizAIResponseDTO.class);
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse OpenAI response for quiz: " + e.getMessage(), e);
        }
    }

    /**
     * Processa a resposta da API e extrai o JSON do desafio
     */
    private DesafioAIResponseDTO processarRespostaDesafio(String rawResponse) {
        try {
            JsonNode root = objectMapper.readTree(rawResponse);
            String content = root.path("choices").get(0).path("message").path("content").asText();

            // Remove possíveis markdown code blocks
            content = content.replaceAll("```json\\s*", "").replaceAll("```\\s*", "").trim();

            return objectMapper.readValue(content, DesafioAIResponseDTO.class);
        } catch (Exception e) {
            throw new RuntimeException("Failed to parse OpenAI response for desafio: " + e.getMessage(), e);
        }
    }

    public boolean isEnabled() {
        return apiKey != null && !apiKey.isBlank() && !apiKey.equals("QUALQUER");
    }

}

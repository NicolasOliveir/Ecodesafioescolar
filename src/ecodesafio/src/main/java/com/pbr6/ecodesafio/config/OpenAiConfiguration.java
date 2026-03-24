package com.pbr6.ecodesafio.config;

import org.springframework.context.annotation.Configuration;

/**
 * Configuração do OpenAI.
 *
 * A integração com OpenAI é feita através do OpenAiService usando RestTemplate.
 * Configure a API Key através da variável de ambiente OPENAI_API_KEY ou
 * no application.yml como ecodesafio.openai.api-key
 */
@Configuration
public class OpenAiConfiguration {
    // A configuração da API Key é feita através do application.yml
    // e injetada diretamente no OpenAiService
}



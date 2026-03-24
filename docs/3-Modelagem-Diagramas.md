# 3 Modelagem e diagramas arquiteturais: (Modelo C4)

<p align="center">
  <img src="./images/Diagrama geral .drawio.png" alt="Diagrama de Contexto"> <br>
  Figura 1: Visão Geral da Solução (Fonte: próprio autor)
</p>

<p>
  
  **Camadas**

* Apresentação (SPA): React + TypeScript + TailwindCSS, Vite, TanStack Router/Query.

* Serviços (API): Spring Boot (REST JSON), ExceptionHandler, gamificação, validação de evidências.

* Dados: PostgreSQL, rotinas de backup com pgBackRest (+ snapshots).

* Serviços Externos: Axios, armazenamento de backups, Swagger/OpenAPI.

* Comunicação: todo tráfego via HTTPS.

 **Fluxo Principal**

* Usuário acessa a SPA e autentica.

* SPA consome API REST para desafios, evidências, quizzes e ranking.

* API aplica regras, persiste no PostgreSQL e retorna respostas.

* Logs/auditoria e backups executados conforme política.

 **Tecnologias**

* Front-end: React, TS, Tailwind, Vite, TanStack Router/Query, Axios.

* Back-end: Java, Spring Boot (REST, ExceptionHandler), Swagger/OpenAPI.

* Dados: PostgreSQL, pgBackRest.
</p>




## 3.1 Nível 1: Diagrama de Contexto
<p align="center">
  <img src="./images/diagrama_de_contexto.png" alt="Diagrama de Contexto"><br>
  Figura 2: Diagrama de Contexto (Fonte: próprio autor)
</p>

Atores Externos:

* Professor: responsável por criar e gerenciar desafios, bem como validar as submissões dos alunos.

* Aluno: principal usuário do sistema, participa de desafios sustentáveis e acompanha seu progresso por meio da plataforma.

* Coordenador: gestor escolar que acessa relatórios e métricas consolidadas para acompanhamento do desempenho institucional.

* Administrador: realiza o gerenciamento de usuários, permissões e configurações gerais do sistema.

Sistema Principal:

* Eco Desafio Escolar: plataforma digital gamificada que centraliza o gerenciamento de usuários, desafios, quizzes, rankings e relatórios, sendo o núcleo da solução tecnológica proposta.

Recursos e Sistemas de Apoio:

* Banco de Dados (PostgreSQL): componente interno do sistema, utilizado para armazenamento e recuperação de informações relacionadas a alunos, turmas, desafios, evidências, pontos e relatórios.
* API Externa de IA: sistema externo que oferece suporte à geração automática de quizzes e desafios, ampliando a capacidade de personalização e automação da plataforma.

Interações:

* Professores, alunos, coordenadores e administradores interagem diretamente com o Eco Desafio Escolar para realizar suas atividades.

* O sistema se comunica com o Banco de Dados para persistência e consulta de dados.

* Em cenários que envolvem geração automática de conteúdos, o sistema consome serviços da API Externa de IA.

Esse diagrama estabelece os limites e a abrangência do Eco Desafio Escolar, evidenciando sua posição como plataforma central e as principais relações que sustentam seu funcionamento no ambiente escolar.


## 3.2 Nível 2: Diagrama de Contêiner

<p align="center">
  <img src="./images/diagrama_conteiner.jpeg" alt="Diagrama de Contêiner"><br>
  Figura 3 – Diagrama de Contêiner  (fonte: Próprio autor)
</p>

O Diagrama de Contêiner apresenta a arquitetura de alto nível do sistema EcoDesafio Escolar, evidenciando como as principais responsabilidades são distribuídas entre os diferentes componentes e quais tecnologias foram adotadas para sua implementação. Esse nível de modelagem é útil tanto para equipes de desenvolvimento quanto para equipes de suporte e operação, pois fornece uma visão clara de como os contêineres se comunicam entre si e com serviços externos.

**Sistema Principal**

* Aplicação Web EcoDesafio Escolar (React, TypeScript, TailwindCSS):
Constitui a camada de interface com o usuário, sendo acessada por alunos, professores, coordenadores e administradores. É responsável por disponibilizar, de forma interativa e acessível, funcionalidades relacionadas à participação em desafios, acompanhamento de progresso, validação de submissões e gestão de usuários. Essa camada funciona como ponto de entrada da solução por meio do navegador.

* API EcoDesafio Escolar (Spring Boot):
Representa o backend do sistema, responsável pela implementação das regras de negócio, coordenação dos fluxos de informação e integração com os serviços de apoio. Atua como intermediário entre a aplicação web e os demais componentes da arquitetura, garantindo a consistência e a integridade dos dados.

  **Recursos e Sistemas de Apoio**

* Banco de Dados (PostgreSQL):
Armazena os dados estruturados do sistema, como informações de usuários, desafios, submissões, rankings e conquistas. A comunicação ocorre diretamente com a API, que realiza operações de leitura e escrita para garantir a persistência e recuperação de informações.

* Sistema de Inteligência Artificial (OpenAI API):
Solução externa integrada ao backend que possibilita a geração automática de quizzes e desafios. Sua utilização amplia a capacidade de personalização da plataforma, sendo acessada por meio de chamadas HTTP no formato JSON.

  **Interações e Comunicação**

* A Aplicação Web comunica-se com a API EcoDesafio Escolar por meio de requisições HTTP.

* A API consulta e persiste dados no Banco de Dados PostgreSQL.

* Para geração de quizzes e desafios personalizados, a API consome o Sistema de Inteligência Artificial.


O Diagrama de Contêiner evidencia a separação das responsabilidades entre as camadas do sistema e as tecnologias selecionadas para cada contêiner. Essa organização proporciona maior clareza arquitetural, permitindo escalabilidade, integração eficiente com serviços externos e suporte adequado às necessidades de operação e manutenção da plataforma EcoDesafio Escolar.


## 3.3 Nível 3: Diagrama de Componentes
<p align="center">
  <img src="./images/COntexto-Diagrama de componentes.jpg" alt="Diagrama de Componentes"><br>
  Figura 4 – Diagrama de Componentes
</p>


### Arquitetura em Três Camadas:<br>

<b>Frontend (Application Front-end - SPA):<b><br>

  Aplicação de página única (SPA) responsiva que provê a interface para os usuários. Consome os dados da API REST no formato JSON.

<b>Backend (API Layer (Controller) e Serviços):<b><br>

  Recebe requisições HTTP do Front-end, além de cuidar da validação da API REST/JSON e delega a execução para a camada de serviço.<br>

  * AuthService: Gerencia a lógica de negócio para autenticação de usuários e gerenciamento de perfis.
  * DesafioService: Comanda a lógica de negócio para criar, gerenciar e validar desafios.
  * GamificationService: Controla a lógica de aplicação de pontos e atualização de rankings.
  * QuizService: Gerencia a lógica de negócio para criar e gerenciar quizzes, incluindo os gerados por IA.
  * Security Component: Gerencia a autenticação e autorização, controlando permissões para acessar e interagir com as APIs do aplicativo.
  * OpenAI (IA Integration): Conexão com a API externa do OpenAI para solicitar a geração de conteúdo para quizzes e desafios.

<b>Camada de Dados (Data Access Layer e Banco de Dados):<b><br>
  * Data Access Layer (Repositories): Realiza a comunicação com o banco de dados para todas as operações relacionadas (CRUDs).
  * Banco de Dados (PostgreSQL): Armazena todos os dados relacionais da aplicação.

<b>Principais Características:<b><br>
  * Comunicação via API REST/JSON entre frontend e backend
  * Separação clara de responsabilidades por componentes (Controllers, Services, Repositories)
  * Integração com IA (OpenAI) para geração automática de conteúdo e quizzes
  * Sistema de gamificação independente
  * Controle de segurança centralizado (Spring Security)

A arquitetura permite a evolução independente dos componentes e facilidade de escalabilidade horizontal.


## 3.4 Nível 4: DER - Diagrama de Entidade-Relacionamento

<p align="center">
  <img src="./images/alternativa_quiz.png" alt="Diagrama de Entidade Relacionamento"> <br>
  Figura 5 – Diagrama de Entidade Relacionamento (DER)
</p>

Sistema de gamificação para educação ambiental com estrutura baseada em:

  * Gestão Escolar: Escolas, turmas e usuários (alunos, professores, coordenação e admin) formam a base organizacional.

  * Núcleo de Atividades: Desafios sustentáveis com submissões de evidências (fotos/vídeos) e sistema de quizzes com perguntas e respostas.

  * Gamificação: Pontuação automática, rankings por turma e conquistas por achievements.

  * Conteúdo: Biblioteca verde com materiais educativos e categorização de desafios.

  * Auditoria: Logs completos para rastrear todas as ações no sistema.

  * Tecnologia: Suporte a geração de conteúdo por IA e controle de acesso por perfis.

Modelo relacional que integra educação ambiental com mecânicas de gamificação para engajar a comunidade escolar.

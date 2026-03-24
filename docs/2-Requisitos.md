# 2 Requisitos

## 2.1 Lista de Atores

- **Aluno (ator primário)** 
    - Perfil principal do sistema.
    - Participa de desafios e quizzes.
    - Acompanha seu progresso, pontuação e conquistas.
- **Professor (ator secundário)**
    - Cria, gerencia e acompanha as atividades.
    - Propõe desafios e quizzes.
    - Avalia e valida a participação dos alunos.
    - Acompanha desempenho individual e coletivo.
- **Escola/Secretaria Escolar**
    - Gerenciamento dos usuários. 
- **Administrador do Sistema**
    - Gerencia usuários, permissões e configurações.
    - Garante a manutenção e o funcionamento da aplicação.
  
## 2.2 Lista de Funcionalidades

### Funcionalidades do **Professor**
  - **Gerenciamento de desafios**: criar, editar, excluir e validar desafios com evidências.
  - **Gerenciamento de quizzes**: criar quizzes personalizados ou usar modelos prontos.
  - **Biblioteca Verde**: adicionar, organizar e compartilhar conteúdos com os alunos.
  - **Monitoramento de desempenho**: acompanhar ranking e estatísticas de participação.

### Funcionalidades da **Secretaria Escolar**
  - **Gerenciamento de turmas e alunos**: criar turmas, cadastrar alunos e redefinir senhas.
  - **Visão institucional**: acessar relatórios consolidados por turma e escola.

### Funcionalidades do **Aluno**
  - **Autenticação simplificada**: email + senha.
  - **Participação em desafios**: visualizar, executar e submeter evidências (ex: foto).
  - **Participação em quizzes**: responder dentro do prazo e receber feedback automático.
  - **Biblioteca Verde**: acessar conteúdos educativos organizados por tema.
  - **Gamificação**: acompanhar ranking e pontos.

### Funcionalidades do **Sistema / Gerais**
  - **Perfis de acesso**: aluno, professor, coordenação, administrador.
  - **Ranking da turma**: classificação dinâmica dos alunos.
  - **Criação de quizzes com IA**: sugestão automática de perguntas e alternativas baseadas no conteúdo da Biblioteca Verde ou em temas definidos pelo professor.
  - **Criação de desafios com IA**: geração de propostas de atividades ecológicas adaptadas à faixa etária e ao contexto da turma.

## 2.3 Requisitos Funcionais

| ID   | Descrição Resumida                                                                                      | Dificuldade <br> (B/M/A)* | Prioridade <br> (B/M/A)* |
|------|---------------------------------------------------------------------------------------------------------| -------------------- | ------------------- |
| RF01 | Permitir o cadastramento do usuário                                                                     | B | A |
| RF02 | Permitir que Professores gerenciar os desafios                                                          | A | A |
| RF03 | Permitir login de usuários                                                                              | M | A |
| RF04 | Permitir que Alunos visualizem desafios e façam submissão como prova                                    | A | A |
| RF05 | Permitir que Professores validem submissões de alunos (Aprovar/Rejeitar)                                | M | A |
| RF06 | Atribuir pontos automaticamente ao aluno quando a submissão for aprovada                                | M | A |
| RF07 | Exibir rankings (geral e por turma) acessíveis aos usuarios                                             | M | A |
| RF08 | Permitir o gerenciamento de permissões por perfil (Aluno, Professor, Coordenação, Administrador) | A | A |
| RF09 | Permitir a criação de quizzes assistida por IA, com base em conteúdos definidos pelo professor          | A | M |
| RF10 | Permitir a criação de desafios assistida por IA, adaptados ao perfil da turma                           | A | M |

*B=Baixa, M=Média, A=Alta.

## 2.4 Requisitos Não Funcionais

| ID | Descrição Resumida                                                                                                 | Prioridade <br> (B/M/A)* |
| -- |--------------------------------------------------------------------------------------------------------------------| ------------------------ |
| RNF01 | Garantir disponibilidade mínima de 85% do tempo útil (24/7), exceto em manutenções programadas                     | A |
| RNF02 | Responder a solicitações do usuário em até 3 segundos em condições normais de rede, exceto criacao via IA          | A |
| RNF03 | Assegurar segurança no acesso por meio de criptografia (HTTPS/TLS) e armazenamento protegido de senhas             | A |
| RNF04 | Adaptar a interface de forma responsiva para uso em desktops, tablets e smartphones                                | A |
| RNF05 | Suportar escalabilidade horizontal para atender aumento no número de usuários simultâneos                          | M |
| RNF06 | Suportar no mínimo 500 usuários simultâneos sem degradação perceptível de desempenho                               | A |

## 2.5 Descrição Resumida dos Casos de Uso ou Histórias de Usuários

### UC01 – Cadastro de usuário
| Campo                  | Descrição                                                                                                                                                                               |
|------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Descrição              | Permite o cadastramento de novos usuários no sistema, associando-os ao perfil adequado (Aluno, Professor, etc.).                                                                        |
| Atores                 | Administrador, Secretaria                                                                                                                                                               |
| Prioridade             | Alta                                                                                                                                                                                    |
| Requisitos associados  | RF01                                                                                                                                                                                    |
| Fluxo Principal        | 1. Usuário acessa a tela de cadastro.<br>2. Preenche os dados obrigatórios.<br>3. Seleciona o perfil.<br>4. Confirma o cadastro.<br>5. Sistema armazena os dados e confirma o cadastro. |

### UC02 – Login de usuário
| Campo                  | Descrição                                                                 |
|------------------------|--------------------------------------------------------------------------|
| Descrição              | Permite que usuários autenticados acessem o sistema conforme seu perfil.  |
| Atores                 | Aluno, Professor, Administrador, Coordenação, Secretaria                     |
| Prioridade             | Alta                                                                      |
| Requisitos associados  | RF03                                                                      |
| Fluxo Principal        | 1. Usuário acessa a tela de login.<br>2. Informa credenciais.<br>3. Sistema valida e libera acesso conforme perfil. |

### UC03 – Gerenciamento de desafios pelo professor
| Campo                  | Descrição                                                                 |
|------------------------|--------------------------------------------------------------------------|
| Descrição              | Permite ao professor criar, editar, excluir e visualizar desafios para os alunos. |
| Atores                 | Professor                                                                |
| Prioridade             | Alta                                                                      |
| Requisitos associados  | RF02                                                                      |
| Fluxo Principal        | 1. Professor acessa a área de desafios.<br>2. Cria ou edita um desafio.<br>3. Define regras, instruções e pontuação.<br>4. Salva o desafio.<br>5. Sistema disponibiliza o desafio para os alunos. |

### UC04 – Submissão de desafio pelo aluno
| Campo                  | Descrição                                                                 |
|------------------------|--------------------------------------------------------------------------|
| Descrição              | Permite ao aluno visualizar desafios e submeter evidências (ex: foto) como prova de realização. |
| Atores                 | Aluno                                                                    |
| Prioridade             | Alta                                                                      |
| Requisitos associados  | RF04                                                                      |
| Fluxo Principal        | 1. Aluno acessa a lista de desafios.<br>2. Seleciona um desafio.<br>3. Realiza a atividade.<br>4. Envia evidência.<br>5. Sistema registra a submissão para validação. |

### UC05 – Validação de submissão pelo professor
| Campo                  | Descrição                                                                 |
|------------------------|--------------------------------------------------------------------------|
| Descrição              | Permite ao professor aprovar ou rejeitar submissões de alunos referentes aos desafios. |
| Atores                 | Professor                                                                |
| Prioridade             | Alta                                                                      |
| Requisitos associados  | RF05                                                                      |
| Fluxo Principal        | 1. Professor acessa as submissões.<br>2. Analisa a evidência enviada.<br>3. Aprova ou rejeita.<br>4. Sistema notifica o aluno e atualiza o status. |

### UC06 – Atribuição automática de pontos
| Campo                  | Descrição                                                                 |
|------------------------|--------------------------------------------------------------------------|
| Descrição              | O sistema atribui pontos automaticamente ao aluno quando a submissão é aprovada. |
| Atores                 | Sistema                                                                  |
| Prioridade             | Alta                                                                      |
| Requisitos associados  | RF06                                                                      |
| Fluxo Principal        | 1. Submissão do aluno é aprovada.<br>2. Sistema calcula e atribui pontos.<br>3. Atualiza ranking e perfil do aluno. |

### UC07 – Exibição de rankings
| Campo                  | Descrição                                                                 |
|------------------------|--------------------------------------------------------------------------|
| Descrição              | Permite a visualização do ranking geral e por turma, mostrando a pontuação dos alunos. |
| Atores                 | Aluno, Professor, Coordenação, Secretaria                                    |
| Prioridade             | Alta                                                                      |
| Requisitos associados  | RF07                                                                      |
| Fluxo Principal        | 1. Usuário acessa a área de rankings.<br>2. Visualiza classificação geral ou por turma.<br>3. Sistema exibe os dados atualizados. |

### UC08 – Gerenciamento de permissões
| Campo                  | Descrição                                                                 |
|------------------------|--------------------------------------------------------------------------|
| Descrição              | Permite o controle de permissões de acesso e funcionalidades conforme o perfil do usuário. |
| Atores                 | Administrador                                                             |
| Prioridade             | Alta                                                                      |
| Requisitos associados  | RF08                                                                      |
| Fluxo Principal        | 1. Administrador acessa a área de permissões.<br>2. Define ou altera permissões por perfil.<br>3. Sistema aplica as regras de acesso. |

### UC09 – Criação de Quiz com IA
| Campo                  | Descrição                                                                 |
|------------------------|----------------------------------------------------------------------------|
| Descrição              | Permite ao professor gerar quizzes automaticamente a partir de temas e conteúdos definidos, com sugestão feita por IA. |
| Atores                 | Professor, Sistema                                                         |
| Prioridade             | Alta                                                                       |
| Requisitos associados  | RF09                                                                       |
| Fluxo Principal        | 1. Professor acessa a área de criação de quizzes.<br>2. Define tema, nível e parâmetros.<br>3. Sistema gera perguntas e alternativas com IA.<br>4. Professor revisa e edita.<br>5. Confirma e publica o quiz. |

### UC10 – Criação de Desafio com IA
| Campo                  | Descrição                                                                 |
|------------------------|----------------------------------------------------------------------------|
| Descrição              | Permite ao professor gerar automaticamente propostas de desafios, adaptadas à turma e ao tema, com auxílio da IA. |
| Atores                 | Professor, Sistema                                                         |
| Prioridade             | Alta                                                                       |
| Requisitos associados  | RF10                                                                       |
| Fluxo Principal        | 1. Professor acessa a área de criação de desafios.<br>2. Define parâmetros básicos (tema, objetivo, faixa etária).<br>3. Sistema gera uma proposta com IA.<br>4. Professor revisa e edita.<br>5. Confirma e publica o desafio. |

## 2.6 Restrições Arquiteturais
 * A API deverá seguir o padrão RESTful, responder em JSON e ser versionada
 * A aplicação web deverá ser feita em React.
 * Deverá usar PostgreSQL.
 * Os dados de cada escola deverão ser isolados.
 * Deverá haver login e controle por papéis.
 * Dados pessoais deverão ser mínimos e criptografados; consentimento para menores.
 * Somente JPEG/PNG/MP4, com limite de tamanho.
 * Pontos e rankings deverão ser reprodutíveis, evidências que valem pontos exigem revisão humana.
 * Deverá registrar logs e métricas essenciais.
 * Deverá ter backup.

## 2.7 Mecanismos Arquiteturais 

| **Análise** | **Design** | **Implementação**                                              |
|-------------|-----------|----------------------------------------------------------------|
| **Persistência** | ORM para mapear entidades e facilitar transações com banco | Hibernate + JPA (Java Persistence API) |
| **Banco de Dados** | Relacional, escalável e seguro | PostgreSQL |
| **Front-end** | Biblioteca SPA (Single Page Application), responsiva | React + TypeScript + TailwindCSS |
| **Back-end** | Arquitetura em camadas + REST API | Java + Spring Boot |
| **Integração** | API RESTful padronizada (JSON, versionada) | Spring Boot REST + OpenAPI/Swagger |
| **Tratamento de Exceções** | Middleware de erros centralizado no back-end | ExceptionHandler do Spring Boot |
| **Testes de Software** | Testes unitários, de integração e e2e | JUnit + Mockito (back-end), Jest/RTL (front-end) |
| **Deploy/Distribuição** | Containerização + Orquestração | Docker + Kubernetes (ou Docker Compose em dev) |
| **Backup e Recuperação** | Backup automático do banco e arquivos | pgBackRest (PostgreSQL) + snapshots de storage |
| **Gerenciamento de estados assíncronos** | Estratégia para lidar com cache, sincronização e chamadas assíncronas | TanStack Query              |
| **Roteamento**                     | Roteamento declarativo e baseado em componentes SPA | TanStack Router             |
| **Cliente HTTP**                   | Biblioteca para consumo de APIs RESTful             | Axios                       |
| **UI Components**                  | Biblioteca de componentes acessíveis e reutilizáveis| Shadcn/UI                   |
| **Estilização**                    | Framework CSS utilitário para design responsivo     | Tailwind CSS                |
| **Build Tool**                     | Empacotador moderno com hot-reload e otimizações    | Vite                        |
| **Formulários com validação**      | Gerenciamento de formulários e validação de dados   | React Hook Form + Yup       |


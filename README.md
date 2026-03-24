# Eco Desafio Escolar

`Sistemas de Informação`

`Trabalho Interdisciplinar: Aplicações de sustentabilidade`

`2025-2`

Descrever resumidamente, em um ou dois parágrafos, o projeto que está sendo desenvolvido.

## Integrantes

* Arthur Monteiro Parreiras
* Gustavo Henrique Gomes Quaresma
* Jean Carlo Machado de Oliveira
* Laura Santiago Novais
* Nicolas Henrique Fonseca de Oliveira
* Vitor da Silva Monteiro

## Orientador

* Cleia Marcia Gomes Amaral

## Instruções de utilização

Este documento descreve como preparar e executar o projeto localmente em modo de desenvolvimento (dev).

### Visão rápida

- Backend: `ecodesafio/` — aplicação Spring Boot (Java 17).
- Frontend: `frontend-eco-desafio-escolar/` — aplicação React + TypeScript com Vite.

### Pré-requisitos (dev)

- Java 17 (JDK 17) instalado e configurado (JAVA_HOME).
- Node.js (versão LTS recomendada, p.ex. Node 18+).

- Yarn (recomendado) ou npm.

Observação: o projeto inclui wrapper Maven (`mvnw` / `mvnw.cmd`) — não é necessário ter Maven global.

### Executando o backend (dev)

Local: `ecodesafio/`

1) Subir um banco PostgreSQL local:

Instale e inicie o PostgreSQL localmente (ou use uma instância existente). Crie o banco `ecodesafio` e assegure que as credenciais batem com `application.yml`.

O `application.yml` do projeto está configurado por padrão para:

- URL: `jdbc:postgresql://localhost:5432/ecodesafio`
- usuário: `postgres`
- senha: `123`

2) Defina a variável de ambiente da OpenAI para testar recursos de IA:

PowerShell:

```powershell
$Env:OPENAI_API_KEY = "sua_chave_aqui"
```

3) Rodar o backend em modo desenvolvimento (usando o wrapper Maven):

PowerShell (na pasta `ecodesafio`):

```powershell
.\mvnw.cmd spring-boot:run
```

Unix-like:

```bash
./mvnw spring-boot:run
```

Após iniciar, a API normalmente estará disponível em http://localhost:8080

Notas rápidas:
- O `application.yml` usa `spring.jpa.hibernate.ddl-auto: update`, que é adequado para dev (aplica alterações de esquema automaticamente).
- A documentação OpenAPI/Swagger (springdoc) tende a ficar disponível em `/swagger-ui.html` ou `/swagger-ui/index.html` quando o servidor estiver ativo.

### Executando o frontend (dev)

Local: `frontend-eco-desafio-escolar/`

1) Na pasta do frontend, instalar dependências:

```powershell
cd frontend-eco-desafio-escolar
yarn install
# ou
npm install
```

2) Configurar a variável de ambiente do frontend (apontando para o backend dev):

Crie um arquivo `.env` copiando `.env.sample` e defina:

```
VITE_API_BASE_URL=http://localhost:8080
```

3) Rodar em modo desenvolvimento:

```powershell
yarn dev
# ou
npm run dev
```

Por padrão o Vite será executado na porta 3000 (o script `dev` usa `--port 3000`). Abra:

http://localhost:3000

Observações:
- O frontend lê a API base através de `import.meta.env.VITE_API_BASE_URL` (veja `src/services/api.ts`).
- O `vite.config.ts` fornece alias `@` para `./src` e integra Tailwind e TanStack Router.

### Testes em ambiente de desenvolvimento

- Backend (maven):

```powershell
.\mvnw.cmd test
```

- Frontend (Vitest):

```powershell
cd frontend-eco-desafio-escolar
npm run test
# ou
yarn test
```

# Documentação

<ol>
<li><a href="docs/1-Apresentação.md"> Apresentação </a></li>
<li><a href="docs/2-Requisitos.md"> Requisitos </a></li>
<li><a href="docs/3-Modelagem-Diagramas.md"> Modelagem e diagramas arquiteturais </a></li>
<li><a href="docs/4-Avaliação-Resultados.md"> Avaliação Crítica dos Resultados </a></li>
<li><a href="docs/5-Conclusão.md"> Conclusão </a></li>
<li><a href="docs/6-Referências.md"> Referências </a></li>
<li><a href="docs/7-Apêndices.md"> Apêndices </a></li>
</ol>

# Código

<li><a href="src/README.md"> Código Fonte</a></li>

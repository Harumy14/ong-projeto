# Projeto Integrador Extensionista II — ONG ConectaAção

## Sobre o projeto

O ONG ConectaAção é um sistema desenvolvido como parte da disciplina Projeto Integrador Extensionista II. Seu objetivo é auxiliar na organização e no gerenciamento de doações, permitindo o cadastro de doadores, a consulta de itens e categorias e o registro de doações.

## Tecnologias utilizadas

- JavaScript
- Node.js
- Express
- Vite+
- HTML e CSS
- MySQL
- mysql2
- dotenv

## Funcionalidades implementadas

- Cadastro, consulta, edição e exclusão de doadores.
- Consulta de categorias de itens.
- Consulta de itens disponíveis.
- Cadastro de doações vinculadas aos doadores.
- Registro de vários itens em uma mesma doação.
- Consulta das doações cadastradas.
- Integração da API com o banco de dados MySQL.
- Verificação do funcionamento da API e da conexão com o banco.

## Estrutura do projeto

- `src/`: arquivos da interface do sistema.
- `server/`: arquivos da API.
- `server/routes/`: rotas de doadores, catálogo e doações.
- `server/db.js`: configuração da conexão com o MySQL.
- `.env`: configurações locais de acesso ao banco de dados.

## Como executar o projeto

### 1. Pré-requisitos

É necessário ter instalado:

- Node.js
- pnpm
- MySQL
- MySQL Workbench (para administrar o banco, se desejado)

### 2. Instalar as dependências

Na pasta principal do projeto, execute:

```bash
pnpm install
```

### 3. Configurar o banco de dados

Crie o banco de dados com o nome `ong_projeto` e execute o script SQL de criação das tabelas da atividade.

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na pasta principal do projeto, utilizando os seguintes campos:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=ong_projeto
```

Substitua `sua_senha` pela senha configurada no MySQL.

**Importante:** o arquivo `.env` contém informações privadas e não deve ser publicado no GitHub.

### 5. Iniciar a API

Abra um terminal no VS Code e execute:

```bash
pnpm api
```

### 6. Iniciar o site

Abra outro terminal no VS Code e execute:

```bash
pnpm dev
```

### 7. Acessar o sistema

Abra o navegador e acesse:

http://localhost:5173/

## Rotas da API

| Método | Rota | Função |
|---|---|---|
| GET | `/api/health` | Verificar a API |
| GET | `/api/db-health` | Verificar a conexão com o banco |
| GET | `/api/doadores` | Listar doadores |
| POST | `/api/doadores` | Cadastrar doador |
| PUT | `/api/doadores/:id` | Atualizar doador |
| DELETE | `/api/doadores/:id` | Excluir doador |
| GET | `/api/categorias` | Listar categorias |
| GET | `/api/itens` | Listar itens |
| GET | `/api/doacoes` | Listar doações |
| POST | `/api/doacoes` | Cadastrar doação |

## Repositório

GitHub: https://github.com/Harumy14/ong-projeto

## Status do projeto

O sistema possui interface web integrada à API Express e ao banco de dados MySQL. As funcionalidades de cadastro e consulta de doadores e doações foram implementadas e testadas durante o desenvolvimento.
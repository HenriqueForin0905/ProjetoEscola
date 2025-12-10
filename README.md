# School Management System Backend

Este projeto é o backend de um sistema de gestão escolar, fornecendo uma API RESTful para gerenciar alunos, matérias, notas e turmas. O backend é construído com Node.js, Express e Sequelize, e está pronto para ser executado em Docker.

## Estrutura de Pastas

```
Backend/
├── APP/
│   ├── controllers/
<<<<<<< HEAD
│   │   ├── alunoController.js
│   │   ├── materiaController.js
│   │   ├── notaController.js
│   │   └── turmaController.js
│   ├── frontend/
│   │   ├── index.html
│   │   ├── main.js
│   │   ├── materias.html
│   │   ├── materias.js
│   │   ├── notas.html
│   │   ├── notas.js
│   │   ├── styles.css
│   │   ├── turmas.html
│   │   └── turmas.js
│   ├── middlewares/
│   │   ├── error.js
│   │   └── logger.js
│   ├── models/
│   │   ├── aluno.js
│   │   ├── materia.js
│   │   ├── nota.js
│   │   └── turma.js
│   ├── routes/
│   │   ├── alunoRoutes.js
│   │   ├── materiaRoutes.js
│   │   ├── notaRoutes.js
│   │   └── turmaRoutes.js
│   ├── app.js
│   ├── database.js
│   └── websocket.js
├── sql-scripts/
│   └── projeto_escolar.sql
=======
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   ├── database.js
│   └── sync.js
├── Docs/
>>>>>>> 477e0345f36f3abc8d284edb81ed9f7788cc18f3
├── Dockerfile
├── db.Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

## Tecnologias

- Node.js
- Express
- Sequelize (ORM)
- PostgreSQL (via Docker)
- Docker e Docker Compose
<<<<<<< HEAD
- WebSocket (para comunicação em tempo real)
- HTML5, CSS3 e JavaScript (Frontend)

## Estrutura do Projeto

### Backend
O backend fornece uma API RESTful através do Express, gerenciando:
- **Alunos**: CRUD completo para gerenciamento de alunos
- **Matérias**: CRUD para matérias disponíveis
- **Notas**: CRUD para notas de alunos
- **Turmas**: CRUD para gerenciamento de turmas
- **WebSocket**: Comunicação em tempo real entre clientes

### Frontend
O frontend é integrado ao backend (pasta `APP/frontend/`) e oferece:
- **index.html**: Página principal com navegação
- **materias.html/materias.js**: Interface para gerenciar matérias
- **notas.html/notas.js**: Interface para gerenciar notas
- **turmas.html/turmas.js**: Interface para gerenciar turmas
- **main.js**: Script principal com funções reutilizáveis
- **styles.css**: Estilos globais da aplicação
=======
>>>>>>> 477e0345f36f3abc8d284edb81ed9f7788cc18f3

## Pré-requisitos

- Docker e Docker Compose instalados

## Como rodar o projeto

1. **Clone o repositório:**
   ```sh
   git clone https://github.com/HenriqueForin0905/ProjetoEscola.git
   cd ProjetoEscola/ProjetoADS/Backend
   ```

2. **Suba os containers:**
   ```sh
   docker-compose up --build
   ```
<<<<<<< HEAD
   - Backend disponível em `http://localhost:3000`
   - Frontend (interface web) disponível em `http://localhost:3000` (servido pelo Express)

3. **Sincronize as tabelas do banco (se necessário):**
   Se as tabelas não forem criadas automaticamente:
=======
   O backend estará disponível em `http://localhost:3000`.

3. **Sincronize as tabelas do banco (opcional):**
   Se precisar criar/sincronizar as tabelas manualmente:
>>>>>>> 477e0345f36f3abc8d284edb81ed9f7788cc18f3
   ```sh
   docker-compose exec app node APP/sync.js
   ```

## Scripts npm

- `npm start` — Inicia o servidor Express
- `npm run dev` — Inicia o servidor com nodemon (desenvolvimento)
- `npm run sync` — Sincroniza as tabelas do banco de dados (cria se não existir)

## Middlewares

- **Logger:** Loga todas as requisições recebidas
- **Tratamento de Erros:** Centraliza respostas de erro 500

## Endpoints

- **Alunos**
  - `GET /api/alunos`
  - `POST /api/alunos`
  - `GET /api/alunos/:id`
  - `PUT /api/alunos/:id`
  - `DELETE /api/alunos/:id`
- **Matérias**
  - `GET /api/materias`
  - `POST /api/materias`
  - `GET /api/materias/:id`
  - `PUT /api/materias/:id`
  - `DELETE /api/materias/:id`
- **Notas**
  - `GET /api/notas`
  - `POST /api/notas`
  - `GET /api/notas/:id`
  - `PUT /api/notas/:id`
  - `DELETE /api/notas/:id`
- **Turmas**
  - `GET /api/turmas`
  - `POST /api/turmas`
  - `GET /api/turmas/:id`
  - `PUT /api/turmas/:id`
  - `DELETE /api/turmas/:id`

<<<<<<< HEAD
## Frontend

O frontend está integrado na aplicação Express e fornece uma interface web intuitiva para:

- **Página Principal (index.html)**: Menu de navegação entre os módulos
- **Módulo de Matérias**: Visualizar, criar, editar e deletar matérias
- **Módulo de Notas**: Gerenciar notas de alunos por matéria
- **Módulo de Turmas**: Gerenciar turmas e seus alunos
- **Estilos Globais (styles.css)**: Design responsivo e consistente

O frontend utiliza **Fetch API** para comunicação com os endpoints do backend e atualiza a interface em tempo real.

=======
>>>>>>> 477e0345f36f3abc8d284edb81ed9f7788cc18f3
## Observações

- O banco de dados é inicializado automaticamente via Docker Compose.
- O arquivo `.env` pode ser usado para variáveis de ambiente, se desejar.
- O projeto está pronto para deploy em qualquer ambiente Docker.
<<<<<<< HEAD

=======
>>>>>>> 477e0345f36f3abc8d284edb81ed9f7788cc18f3

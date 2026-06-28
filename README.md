# ODS 4 — Educação de Qualidade

Plataforma fullstack de gestão educacional alinhada ao **Objetivo de Desenvolvimento Sustentável nº 4 da ONU**, desenvolvida como projeto final de curso.

> "Garantir educação inclusiva, equitativa e de qualidade, e promover oportunidades de aprendizagem ao longo da vida para todos." — ONU, ODS 4

---

## O Problema

Milhões de pessoas no Brasil enfrentam barreiras para acessar educação de qualidade: falta de visibilidade sobre cursos disponíveis, processos manuais de matrícula e ausência de ferramentas acessíveis para gestão educacional em instituições públicas e ONGs.

Esta plataforma centraliza o gerenciamento de **usuários, instituições, cursos e matrículas**, tornando a administração educacional mais eficiente e democrática.

---

## Público-Alvo

| Perfil | Descrição |
| --- | --- |
| Alunos | Estudantes em busca de cursos que ampliem suas competências |
| Professores | Educadores que gerenciam cursos e acompanham o progresso dos alunos |
| Instituições | Escolas públicas, privadas e ONGs com necessidade de gestão educacional |

---

## Estrutura do Projeto

```bash
projeto_final_recode/
├── backend/     # API REST — Spring Boot + MySQL
├── frontend/    # Interface web — ReactJS + CSS puro
├── .gitignore
└── README.md
```

---

## Stack Tecnológica

### Backend

| Tecnologia | Versão | Função |
| --- | --- | --- |
| Java | 21 | Linguagem |
| Spring Boot | 3.5.16 | Framework principal |
| Spring Data JPA | — | Persistência |
| Hibernate | 6.6.x | ORM |
| MySQL | 8+ | Banco de dados |
| Maven | 3.9+ | Build e dependências |

### Frontend

| Tecnologia | Versão | Função |
| --- | --- | --- |
| React | 18.3.1 | Biblioteca de interface |
| React Router DOM | 6.28.0 | Roteamento SPA |
| Axios | 1.7.7 | Requisições HTTP |
| Vite | 5.4.10 | Bundler |
| CSS Puro | — | Estilização com temas light/dark |

---

## Como Executar

### Pré-requisitos

- Java 21+
- Maven 3.9+
- MySQL 8+ rodando
- Node.js 18+ e npm 9+

### 1. Backend

```bash
cd backend
```

Configure a senha do MySQL em `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    password: sua_senha_aqui
```

```bash
mvn spring-boot:run
```

API disponível em: `http://localhost:8080/api`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Interface disponível em: `http://localhost:3000`

> O banco `educacao_ods4` é criado automaticamente na primeira execução.

---

## Funcionalidades

| Módulo | Operações |
| --- | --- |
| Usuários | Cadastro (aluno/professor/admin), edição, ativar/desativar, exclusão |
| Instituições | Cadastro (pública/privada/ONG), edição, ativar/desativar, exclusão |
| Cursos | Criação com vínculo a instituição e instrutor, ativar/desativar, exclusão |
| Matrículas | Matrícula de alunos em cursos, controle de progresso (0–100%) e status |

---

## Endpoints da API

Base URL: `http://localhost:8080/api`

| Recurso | Endpoint base |
| --- | --- |
| Usuários | `/users` |
| Instituições | `/institutions` |
| Cursos | `/courses` |
| Matrículas | `/enrollments` |

Todos os recursos suportam `GET`, `POST`, `PUT`, `DELETE` e `PATCH /toggle-active`.

Documentação completa: [`backend/README.md`](backend/README.md)

---

## Arquitetura Backend

```bash
Controller → Service → Repository → MySQL
    ↑                        ↑
  DTO (Request)          Entity (JPA)
    ↓
  DTO (Response)
```

- **Controller** — recebe requisições HTTP e valida entrada
- **Service** — lógica de negócio e regras de validação
- **Repository** — acesso ao banco via Spring Data JPA
- **DTO** — objetos de transferência separados das entidades
- **GlobalExceptionHandler** — tratamento centralizado de erros

---

## Arquitetura Frontend

```bash
Pages → Hooks → API Modules → Backend (proxy Vite)
          ↓
      Components
          ↓
     ThemeContext
```

- **Pages** — telas da aplicação (`Home`, `Users`, `Institutions`, `Courses`, `Enrollments`)
- **Hooks** — encapsulam estado e operações CRUD por entidade
- **API Modules** — camada de comunicação com o backend via Axios
- **Components** — `Navbar`, `Footer`, `Button`, `Card`, `Modal`, `Table`
- **ThemeContext** — modo claro/escuro com persistência em `localStorage`

Documentação completa: [`frontend/README.md`](frontend/README.md)

---

## Telas

| Rota | Descrição |
| --- | --- |
| `/` | Hero, estatísticas em tempo real, ODS 4, público-alvo e impacto social |
| `/usuarios` | CRUD de usuários com papéis (aluno, professor, admin) |
| `/instituicoes` | CRUD de instituições (pública, privada, ONG) |
| `/cursos` | CRUD de cursos com categoria, nível e carga horária |
| `/matriculas` | Matrículas com barra de progresso e controle de status |

---

## Impacto Esperado

- Ampliar o acesso a cursos e programas educacionais em comunidades vulneráveis
- Facilitar a adoção de ferramentas modernas por instituições públicas
- Fomentar o aprendizado contínuo como motor de transformação social
- Oferecer visibilidade do progresso dos alunos para decisões educacionais melhores

---

## Autor

Desenvolvido por **Felipe Mascena** como projeto final de curso.
Tema: **ODS 4 — Educação de Qualidade** | Organização das Nações Unidas.

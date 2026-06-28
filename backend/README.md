# ODS 4 — Educação de Qualidade

API REST desenvolvida como projeto final do curso, alinhada ao Objetivo de Desenvolvimento Sustentável nº 4 da ONU: **garantir educação inclusiva, equitativa e de qualidade, e promover oportunidades de aprendizagem ao longo da vida para todos**.

---

## Tecnologias

| Camada | Tecnologia |
| -------- | ----------- |
| Linguagem | Java 21 |
| Framework | Spring Boot 3.5.16 |
| Persistência | Spring Data JPA + Hibernate |
| Banco de dados | MySQL 8+ |
| Build | Maven 3.9+ |
| Validação | Jakarta Bean Validation |
| Servidor | Tomcat (embutido) |

---

## Arquitetura

O projeto segue a arquitetura em camadas padrão do ecossistema Spring:

```bash
Controller  →  Service  →  Repository  →  Banco de dados
    ↑              ↑
  Request        Entity
   (DTO)         (JPA)
    ↓
  Response
   (DTO)
```

- **Controller** — recebe requisições HTTP, valida entrada, devolve resposta
- **Service** — contém toda a lógica de negócio e regras de validação
- **Repository** — acesso ao banco via Spring Data JPA
- **Entity** — mapeamento objeto-relacional (tabelas do MySQL)
- **DTO** — objetos de transferência de dados (Request/Response separados das entidades)
- **Exception** — tratamento centralizado de erros via `@RestControllerAdvice`

---

## Estrutura do Projeto

```bash
backend/
├── pom.xml
└── src/
    └── main/
        ├── java/com/educacao/ods4/
        │   ├── EducacaoOds4Application.java
        │   ├── config/
        │   │   └── CorsConfig.java              # Configuração de CORS
        │   ├── controller/
        │   │   ├── UserController.java
        │   │   ├── InstitutionController.java
        │   │   ├── CourseController.java
        │   │   └── EnrollmentController.java
        │   ├── dto/
        │   │   ├── request/                     # Dados de entrada (validados)
        │   │   │   ├── UserRequest.java
        │   │   │   ├── InstitutionRequest.java
        │   │   │   ├── CourseRequest.java
        │   │   │   └── EnrollmentRequest.java
        │   │   └── response/                    # Dados de saída (sem senha, etc.)
        │   │       ├── UserResponse.java
        │   │       ├── InstitutionResponse.java
        │   │       ├── CourseResponse.java
        │   │       └── EnrollmentResponse.java
        │   ├── entity/
        │   │   ├── User.java
        │   │   ├── Institution.java
        │   │   ├── Course.java
        │   │   └── Enrollment.java
        │   ├── enums/
        │   │   ├── UserRole.java
        │   │   ├── InstitutionType.java
        │   │   ├── CourseCategory.java
        │   │   ├── CourseLevel.java
        │   │   └── EnrollmentStatus.java
        │   ├── exception/
        │   │   ├── ResourceNotFoundException.java
        │   │   ├── BusinessException.java
        │   │   └── GlobalExceptionHandler.java
        │   ├── repository/
        │   │   ├── UserRepository.java
        │   │   ├── InstitutionRepository.java
        │   │   ├── CourseRepository.java
        │   │   └── EnrollmentRepository.java
        │   └── service/
        │       ├── UserService.java
        │       ├── InstitutionService.java
        │       ├── CourseService.java
        │       └── EnrollmentService.java
        └── resources/
            ├── application.yml                  # Configurações da aplicação
            └── db/
                └── init.sql                     # Dados de exemplo para testes
```

---

## Pré-requisitos

- [Java JDK 21+](https://www.oracle.com/java/technologies/downloads/)
- [Apache Maven 3.9+](https://maven.apache.org/download.cgi)
- [MySQL 8.0+](https://dev.mysql.com/downloads/)

---

## Configuração e Execução

### 1. Clonar / abrir o projeto

Abra a pasta `backend/` no seu editor.

### 2. Configurar o banco de dados

Edite o arquivo `src/main/resources/application.yml` e substitua `sua_senha_aqui` pela senha do seu MySQL:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/educacao_ods4?createDatabaseIfNotExist=true&...
    username: root
    password: sua_senha_aqui   # <-- altere aqui
```

O banco `educacao_ods4` é criado automaticamente na primeira execução.

### 3. Executar a aplicação

```bash
cd backend
mvn spring-boot:run
```

A API estará disponível em:

```bash
http://localhost:8080/api
```

### 4. Carregar dados de exemplo (opcional)

Execute o script SQL após a primeira inicialização:

```bash
mysql -u root -p educacao_ods4 < src/main/resources/db/init.sql
```

---

## Endpoints da API

Base URL: `http://localhost:8080/api`

### Usuários `/users`

| Método | Rota | Descrição |
| -------- | ------ | ----------- |
| `GET` | `/users` | Lista todos os usuários |
| `GET` | `/users/{id}` | Busca usuário por ID |
| `GET` | `/users/role/{role}` | Lista por papel (`STUDENT`, `TEACHER`, `ADMIN`) |
| `POST` | `/users` | Cria novo usuário |
| `PUT` | `/users/{id}` | Atualiza usuário |
| `PATCH` | `/users/{id}/toggle-active` | Ativa/desativa usuário |
| `DELETE` | `/users/{id}` | Remove usuário |

**Exemplo de criação de usuário:**

```json
POST /api/users
{
  "name": "Maria Silva",
  "email": "maria@email.com",
  "password": "senha123",
  "role": "STUDENT"
}
```

---

### Instituições `/institutions`

| Método | Rota | Descrição |
| -------- | ------ | ----------- |
| `GET` | `/institutions` | Lista todas as instituições |
| `GET` | `/institutions/{id}` | Busca instituição por ID |
| `GET` | `/institutions/type/{type}` | Filtra por tipo (`PUBLIC`, `PRIVATE`, `NGO`) |
| `GET` | `/institutions/city/{city}` | Filtra por cidade |
| `POST` | `/institutions` | Cadastra nova instituição |
| `PUT` | `/institutions/{id}` | Atualiza instituição |
| `PATCH` | `/institutions/{id}/toggle-active` | Ativa/desativa instituição |
| `DELETE` | `/institutions/{id}` | Remove instituição |

**Exemplo de criação de instituição:**

```json
POST /api/institutions
{
  "name": "Escola Municipal São João",
  "type": "PUBLIC",
  "address": "Rua das Flores, 100",
  "city": "São Paulo",
  "state": "SP",
  "website": "https://escolasaojoao.edu.br"
}
```

---

### Cursos `/courses`

| Método | Rota | Descrição |
| -------- | ------ | ----------- |
| `GET` | `/courses` | Lista todos os cursos |
| `GET` | `/courses/{id}` | Busca curso por ID |
| `GET` | `/courses/category/{category}` | Filtra por categoria |
| `GET` | `/courses/level/{level}` | Filtra por nível (`BASIC`, `INTERMEDIATE`, `ADVANCED`) |
| `POST` | `/courses` | Cadastra novo curso |
| `PUT` | `/courses/{id}` | Atualiza curso |
| `PATCH` | `/courses/{id}/toggle-active` | Ativa/desativa curso |
| `DELETE` | `/courses/{id}` | Remove curso |

**Exemplo de criação de curso:**

```json
POST /api/courses
{
  "title": "Alfabetização Digital",
  "description": "Introdução à informática para adultos.",
  "category": "TECHNOLOGY",
  "level": "BASIC",
  "durationHours": 40,
  "maxStudents": 30,
  "institutionId": 1,
  "instructorId": 2
}
```

**Categorias disponíveis:** `LITERACY`, `MATHEMATICS`, `SCIENCE`, `TECHNOLOGY`, `ARTS`, `LANGUAGES`, `PROFESSIONAL_TRAINING`, `CITIZENSHIP`

---

### Matrículas `/enrollments`

| Método | Rota | Descrição |
| -------- | ------ | ----------- |
| `GET` | `/enrollments` | Lista todas as matrículas |
| `GET` | `/enrollments/{id}` | Busca matrícula por ID |
| `GET` | `/enrollments/student/{studentId}` | Matrículas de um aluno |
| `GET` | `/enrollments/course/{courseId}` | Alunos matriculados em um curso |
| `POST` | `/enrollments` | Realiza nova matrícula |
| `PUT` | `/enrollments/{id}` | Atualiza progresso da matrícula |
| `PATCH` | `/enrollments/{id}/status/{status}` | Atualiza status da matrícula |
| `DELETE` | `/enrollments/{id}` | Cancela matrícula |

**Exemplo de matrícula:**

```json
POST /api/enrollments
{
  "studentId": 3,
  "courseId": 1
}
```

**Status disponíveis:** `PENDING`, `ACTIVE`, `COMPLETED`, `CANCELLED`

---

## Modelo de Dados

```sql
users
├── id           BIGINT PK
├── name         VARCHAR NOT NULL
├── email        VARCHAR UNIQUE NOT NULL
├── password     VARCHAR NOT NULL
├── role         ENUM(STUDENT, TEACHER, ADMIN)
├── active       BOOLEAN DEFAULT true
├── created_at   DATETIME
└── updated_at   DATETIME

institutions
├── id           BIGINT PK
├── name         VARCHAR NOT NULL
├── type         ENUM(PUBLIC, PRIVATE, NGO)
├── address      VARCHAR NOT NULL
├── city         VARCHAR NOT NULL
├── state        CHAR(2) NOT NULL
├── website      VARCHAR
├── active       BOOLEAN DEFAULT true
├── created_at   DATETIME
└── updated_at   DATETIME

courses
├── id              BIGINT PK
├── title           VARCHAR NOT NULL
├── description     TEXT
├── category        ENUM(LITERACY, MATHEMATICS, ...)
├── level           ENUM(BASIC, INTERMEDIATE, ADVANCED)
├── duration_hours  INT NOT NULL
├── max_students    INT
├── institution_id  BIGINT FK → institutions
├── instructor_id   BIGINT FK → users
├── active          BOOLEAN DEFAULT true
├── created_at      DATETIME
└── updated_at      DATETIME

enrollments
├── id            BIGINT PK
├── student_id    BIGINT FK → users
├── course_id     BIGINT FK → courses
├── status        ENUM(PENDING, ACTIVE, COMPLETED, CANCELLED)
├── progress      INT DEFAULT 0  (0–100%)
├── enrolled_at   DATETIME
└── completed_at  DATETIME
```

---

## Respostas de Erro

A API retorna erros padronizados em JSON:

**Recurso não encontrado (404):**

```json
{
  "status": 404,
  "message": "Curso com ID 99 não encontrado(a)",
  "timestamp": "2026-06-27T20:00:00"
}
```

**Erro de negócio (409):**

```json
{
  "status": 409,
  "message": "Aluno já está matriculado neste curso",
  "timestamp": "2026-06-27T20:00:00"
}
```

**Erro de validação (400):**

```json
{
  "status": 400,
  "message": "Erro de validação",
  "errors": {
    "email": "E-mail inválido",
    "name": "Nome é obrigatório"
  },
  "timestamp": "2026-06-27T20:00:00"
}
```

---

## Regras de Negócio

- E-mail de usuário deve ser único no sistema
- Apenas usuários com papel `STUDENT` podem ser matriculados em cursos
- Apenas `TEACHER` ou `ADMIN` podem ser definidos como instrutores de um curso
- Um aluno não pode se matricular duas vezes no mesmo curso
- Não é permitido se matricular em curso inativo
- Se o curso tiver `maxStudents` definido, a matrícula é bloqueada ao atingir o limite
- Ao marcar uma matrícula como `COMPLETED`, o progresso é automaticamente definido como `100%`

---

## CORS

A API está configurada para aceitar requisições de qualquer origem, permitindo integração direta com qualquer frontend durante o desenvolvimento. Em produção, restrinja as origens no arquivo `CorsConfig.java`.

---

## Alinhamento com o ODS 4

| Entidade | Contribuição para a ODS 4 |
| ---------- | -------------------------- |
| **Usuários** | Representa estudantes, professores e administradores do sistema educacional |
| **Instituições** | Mapeia escolas públicas, privadas e ONGs que oferecem educação |
| **Cursos** | Registra as ofertas educacionais com categorias como Alfabetização, Ciências e Tecnologia |
| **Matrículas** | Controla o acesso e o progresso dos alunos, promovendo aprendizagem inclusiva |

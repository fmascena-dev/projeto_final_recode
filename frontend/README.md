# ODS 4 — Educação de Qualidade | Frontend

Interface web da plataforma de gestão educacional alinhada ao **ODS 4 da ONU (Educação de Qualidade)**, desenvolvida em ReactJS com CSS puro e integração com a API REST do backend Spring Boot.

---

## Sumário

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Execução](#instalação-e-execução)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Páginas e Rotas](#páginas-e-rotas)
- [Componentes](#componentes)
- [Hooks Customizados](#hooks-customizados)
- [Módulos de API](#módulos-de-api)
- [Temas (Light / Dark)](#temas-light--dark)
- [Acessibilidade](#acessibilidade)
- [Build para Produção](#build-para-produção)
- [Variáveis de Ambiente](#variáveis-de-ambiente)

---

## Sobre o Projeto

A plataforma conecta **alunos, professores e instituições** com o objetivo de democratizar o acesso à educação de qualidade, conforme proposto pelo ODS 4 da ONU.

**Funcionalidades:**

- Cadastro, edição, ativação/desativação e exclusão de **Usuários**
- Cadastro e gestão de **Instituições** de ensino (públicas, privadas e ONGs)
- Criação e gerenciamento de **Cursos** vinculados a instituições e instrutores
- Controle de **Matrículas** com acompanhamento de progresso e status
- Página inicial com apresentação do problema, ODS 4, público-alvo e impacto social
- **Modo claro e escuro** com persistência no localStorage
- Design responsivo para desktop e mobile

---

## Tecnologias

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| React | 18.3.1 | Biblioteca de interface |
| React Router DOM | 6.28.0 | Roteamento SPA |
| Axios | 1.7.7 | Requisições HTTP à API |
| Vite | 5.4.10 | Bundler e servidor de desenvolvimento |
| CSS Puro | — | Estilização com variáveis CSS para temas |

Sem UI frameworks externos — toda estilização é CSS puro com variáveis customizadas.

---

## Pré-requisitos

- **Node.js** 18+ e **npm** 9+
- **Backend** rodando em `http://localhost:8080` (ver [backend/README.md](../backend/README.md))

---

## Instalação e Execução

```bash
# 1. Entre na pasta do frontend
cd frontend

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

> O Vite faz proxy automático de `/api` para `http://localhost:8080`, então o backend precisa estar rodando para os dados aparecerem.

---

## Estrutura de Pastas

```bash
frontend/
├── public/
├── src/
│   ├── api/                    # Módulos de integração com a API REST
│   │   ├── axios.js            # Instância base do Axios (baseURL: /api)
│   │   ├── usersApi.js
│   │   ├── institutionsApi.js
│   │   ├── coursesApi.js
│   │   └── enrollmentsApi.js
│   │
│   ├── components/             # Componentes reutilizáveis
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Footer/
│   │   ├── Modal/
│   │   ├── Navbar/
│   │   └── Table/
│   │
│   ├── context/
│   │   └── ThemeContext.jsx    # Contexto global de tema (light/dark)
│   │
│   ├── hooks/                  # Hooks customizados para cada entidade
│   │   ├── useUsers.js
│   │   ├── useInstitutions.js
│   │   ├── useCourses.js
│   │   └── useEnrollments.js
│   │
│   ├── pages/                  # Páginas da aplicação
│   │   ├── Home/
│   │   ├── Users/
│   │   ├── Institutions/
│   │   ├── Courses/
│   │   └── Enrollments/
│   │
│   ├── App.jsx                 # Rotas e layout global
│   ├── App.css
│   ├── index.css               # Variáveis CSS, reset e estilos globais
│   └── main.jsx                # Entry point
│
├── index.html
├── vite.config.js
└── package.json
```

---

## Páginas e Rotas

| Rota | Componente | Descrição |
| --- | --- | --- |
| `/` | `Home` | Página inicial: hero, estatísticas, problema, ODS 4, público-alvo, impacto e CTA |
| `/usuarios` | `Users` | CRUD completo de usuários (alunos, professores, admins) |
| `/instituicoes` | `Institutions` | CRUD de instituições de ensino |
| `/cursos` | `Courses` | CRUD de cursos com vínculo a instituição e instrutor |
| `/matriculas` | `Enrollments` | Controle de matrículas com progresso e status |

---

## Componentes

- `<Navbar />`
Barra de navegação fixa no topo. Contém links ativos via `NavLink`, menu hambúrguer para mobile e botão de alternância de tema (☀️ / 🌙).

- `<Footer />`
Rodapé em 3 colunas: descrição da plataforma, informações sobre o ODS 4 e links de navegação.

- `<Button variant size />`
Botão reutilizável com suporte a variantes e tamanhos.

| Prop | Valores | Padrão |
| --- | --- | --- |
| `variant` | `primary` `secondary` `danger` `success` `warning` `ghost` | `primary` |
| `size` | `sm` `md` `lg` | `md` |

- `<Card icon value label />`
Card de estatística com ícone, valor numérico e legenda. Usado na página Home.

- `<Modal isOpen onClose title />`
Modal acessível com fechamento por ESC e clique fora. Bloqueia o scroll do body enquanto aberto, com animação de slide-up.

- `<Table columns rows emptyMessage />`
Tabela genérica que recebe colunas (array de strings) e linhas (array de arrays com strings ou JSX).

---

## Hooks Customizados

Cada entidade possui um hook que encapsula o estado e as operações CRUD:

```js
// Exemplo: useUsers
const { users, loading, error, createUser, updateUser, deleteUser, toggleActive } = useUsers();
```

| Hook | Estado exposto | Operações |
| --- | --- | --- |
| `useUsers` | `users`, `loading`, `error` | `createUser`, `updateUser`, `deleteUser`, `toggleActive` |
| `useInstitutions` | `institutions`, `loading`, `error` | `createInstitution`, `updateInstitution`, `deleteInstitution`, `toggleActive` |
| `useCourses` | `courses`, `loading`, `error` | `createCourse`, `updateCourse`, `deleteCourse`, `toggleActive` |
| `useEnrollments` | `enrollments`, `loading`, `error` | `createEnrollment`, `updateEnrollment`, `updateStatus`, `deleteEnrollment` |

Cada hook busca os dados automaticamente na montagem do componente (`useEffect`) e atualiza a lista após cada operação.

---

## Módulos de API

Todos os módulos usam a instância do Axios configurada em `src/api/axios.js` com `baseURL: '/api'` (proxy Vite → `http://localhost:8080`).

### `usersApi`

| Função | Método | Endpoint |
| --- | --- | --- |
| `getAll()` | GET | `/users` |
| `getById(id)` | GET | `/users/{id}` |
| `getByRole(role)` | GET | `/users/role/{role}` |
| `create(data)` | POST | `/users` |
| `update(id, data)` | PUT | `/users/{id}` |
| `remove(id)` | DELETE | `/users/{id}` |
| `toggleActive(id)` | PATCH | `/users/{id}/toggle-active` |

### `institutionsApi`

| Função | Método | Endpoint |
| --- | --- | --- |
| `getAll()` | GET | `/institutions` |
| `getById(id)` | GET | `/institutions/{id}` |
| `create(data)` | POST | `/institutions` |
| `update(id, data)` | PUT | `/institutions/{id}` |
| `remove(id)` | DELETE | `/institutions/{id}` |
| `toggleActive(id)` | PATCH | `/institutions/{id}/toggle-active` |

### `coursesApi`

| Função | Método | Endpoint |
| --- | --- | --- |
| `getAll()` | GET | `/courses` |
| `getById(id)` | GET | `/courses/{id}` |
| `create(data)` | POST | `/courses` |
| `update(id, data)` | PUT | `/courses/{id}` |
| `remove(id)` | DELETE | `/courses/{id}` |
| `toggleActive(id)` | PATCH | `/courses/{id}/toggle-active` |

### `enrollmentsApi`

| Função | Método | Endpoint |
| --- | --- | --- |
| `getAll()` | GET | `/enrollments` |
| `getById(id)` | GET | `/enrollments/{id}` |
| `getByStudent(studentId)` | GET | `/enrollments/student/{studentId}` |
| `getByCourse(courseId)` | GET | `/enrollments/course/{courseId}` |
| `create(data)` | POST | `/enrollments` |
| `update(id, data)` | PUT | `/enrollments/{id}` |
| `updateStatus(id, status)` | PATCH | `/enrollments/{id}/status?status={status}` |
| `remove(id)` | DELETE | `/enrollments/{id}` |

---

## Temas (Light / Dark)

O tema é gerenciado pelo `ThemeContext` e persiste no `localStorage` com a chave `theme`.

**Cores no modo claro:**

| Variável | Valor |
| --- | --- |
| `--color-bg` | `#ffffff` |
| `--color-surface` | `#f0f4ff` |
| `--color-primary` | `#1a56db` |
| `--color-text` | `#1a202c` |

**Cores no modo escuro:**

| Variável | Valor |
| --- | --- |
| `--color-bg` | `#0f1117` |
| `--color-surface` | `#1a1f2e` |
| `--color-primary` | `#4d7fe8` |
| `--color-text` | `#e2e8f0` |

O atributo `data-theme="dark"` é aplicado ao `<html>` para ativar as variáveis do modo escuro.

---

## Acessibilidade

A plataforma foi desenvolvida com foco em acessibilidade visual e por teclado, garantindo que usuários com deficiências visuais ou motoras possam navegar e utilizar todas as funcionalidades.

### Navegação por Teclado

| Tecla | Ação |
| --- | --- |
| `Tab` | Avança para o próximo elemento focável |
| `Shift + Tab` | Volta para o elemento anterior |
| `Enter` / `Space` | Ativa botões e links |
| `Escape` | Fecha modais abertos |

A tecla `Tab` percorre **todos os elementos interativos e de conteúdo** em ordem visual:

- Navbar (brand → links → botão de tema)
- Conteúdo principal da página (títulos, textos, cards, listas)
- Botões de ação
- Links do footer

### Skip Link

Ao pressionar `Tab` pela primeira vez em qualquer página, um link **"Pular para o conteúdo principal"** aparece no topo da tela. Ao ativá-lo, o foco pula diretamente para o `<main>`, ignorando a Navbar — essencial para usuários que navegam exclusivamente por teclado.

### Indicador de Foco Visual

Todos os elementos focáveis exibem um contorno de **2px com offset de 1px** ao receberem foco via teclado:

- Fundo claro: `outline: 2px solid #001124`
- Fundo escuro: `outline: 2px solid #ffffff`
- Botões sobre hero/CTA (fundo azul): `outline: 2px solid #ffffff`

O outline **não aparece ao clicar** — apenas ao navegar via teclado (`:focus-visible`), evitando poluição visual para usuários de mouse.

### Semântica e Leitores de Tela

| Técnica | Aplicação |
| --- | --- |
| `aria-label` | Botões de ação com contexto ("Editar usuário João Silva") |
| `aria-labelledby` | Sections apontam para seus `<h2>` pelo `id` |
| `aria-required` | Campos obrigatórios nos formulários |
| `aria-live="polite"` | Estado de carregamento anunciado automaticamente |
| `aria-busy="true"` | Indica carregamento em progresso |
| `role="alert"` | Mensagens de erro anunciadas imediatamente |
| `role="dialog"` + `aria-modal` | Modal identificado corretamente por leitores de tela |
| `role="list"` | Listas de conteúdo com semântica explícita |
| `aria-hidden="true"` | Emojis decorativos ignorados pelo leitor de tela |
| `scope="col"` | Cabeçalhos de tabela identificados corretamente |
| `htmlFor` / `id` | Todos os `<label>` vinculados ao `<input>` correspondente |

### Estrutura Semântica da Página Home

A página inicial possui hierarquia de títulos e landmarks completos:

```html
<nav aria-label="Navegação principal">
<main id="main-content">
  <section aria-labelledby="hero-title">      → H1
  <section aria-labelledby="stats-title">     → H2 + Cards com aria-label
  <section aria-labelledby="problem-title">   → H2 + Lista de problemas
  <section aria-labelledby="ods-title">       → H2 + Pilares como lista
  <section aria-labelledby="audience-title">  → H2 + Cards como <article>
  <section aria-labelledby="impact-title">    → H2 + Itens com H3
  <section aria-labelledby="cta-title">       → H2 + Botões de ação
<footer role="contentinfo">
```

### Modal com Focus Trap

Ao abrir um modal:

1. O foco vai automaticamente para o primeiro campo do formulário
2. `Tab` e `Shift+Tab` circulam **apenas dentro do modal** — o foco não escapa para o conteúdo atrás
3. `Escape` fecha o modal
4. Ao fechar, o foco retorna ao botão que abriu o modal

### Classe Utilitária `.sr-only`

Conteúdo visualmente oculto mas lido por leitores de tela:

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}
```

---

## Build para Produção

```bash
npm run build
```

Os arquivos otimizados são gerados em `frontend/dist/`. Para visualizar localmente antes de publicar:

```bash
npm run preview
```

---

## Variáveis de Ambiente

Crie um arquivo `.env.local` na pasta `frontend/` para sobrescrever configurações locais:

```env
VITE_API_URL=http://localhost:8080
```

> Em desenvolvimento, o proxy do Vite (`/api` → `http://localhost:8080`) já resolve sem necessidade de variáveis de ambiente.

---

## Autor

Desenvolvido por **Felipe Mascena** como projeto final do curso, alinhado ao **ODS 4 — Educação de Qualidade** da Organização das Nações Unidas.

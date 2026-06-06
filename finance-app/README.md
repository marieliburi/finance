# 💰 Finance — Sistema de Gestão Financeira Pessoal

Aplicação web moderna para controle de receitas, despesas, categorias, metas e relatórios financeiros. Desenvolvida com React + TypeScript, consumindo uma API REST em Java Spring Boot.

---

## 🚀 Tecnologias Utilizadas

| Tecnologia | Função |
|---|---|
| React 18 + TypeScript | Framework principal |
| Vite | Ferramenta de build |
| React Router DOM | Navegação entre rotas |
| Axios | Comunicação com a API REST |
| React Hook Form | Gerenciamento de formulários |
| Zod | Validação de formulários |
| Tailwind CSS | Estilização |
| Recharts | Gráficos e visualizações |
| React Context API | Gerenciamento de estado |

---

## 📁 Estrutura do Projeto

```
src
├── assets                  # Imagens e arquivos estáticos
├── components              # Componentes reutilizáveis
│   ├── Navbar
│   ├── Sidebar
│   ├── Header
│   ├── Card
│   ├── Table
│   ├── Modal
│   └── Loading
├── pages                   # Páginas da aplicação
│   ├── Login               # Tela de login e cadastro
│   ├── Dashboard           # Tela inicial com navegação
│   ├── Transactions        # CRUD de transações
│   ├── Categories          # CRUD de categorias
│   ├── Reports             # Relatórios e gráficos
│   ├── Goals               # Metas financeiras
│   └── Profile             # Perfil do usuário
├── services                # Comunicação com a API
│   ├── api.ts              # Configuração base do Axios
│   ├── authService.ts
│   ├── transactionService.ts
│   ├── categoryService.ts
│   └── reportService.ts
├── routes
│   └── AppRoutes.tsx       # Definição de todas as rotas
├── layouts
│   └── PrivateLayout.tsx   # Layout com Sidebar e Header
├── hooks                   # Hooks customizados
├── contexts                # Contextos (autenticação, etc.)
├── types                   # Tipagens TypeScript
│   └── auth.ts
└── utils                   # Funções utilitárias
```

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

- Node.js v20 ou superior
- npm

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/finance-app.git

# Entre na pasta do projeto
cd finance-app

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse em: [http://localhost:5173](http://localhost:5173)

---

## 📦 Dependências

```bash
npm install react-router-dom axios react-hook-form zod @hookform/resolvers recharts
npm install -D tailwindcss @tailwindcss/vite
```

---

## 🗺️ Rotas da Aplicação

| Rota | Página | Acesso |
|---|---|---|
| `/` | Login | Público |
| `/login` | Login | Público |
| `/register` | Cadastro | Público |
| `/dashboard` | Tela inicial | Privado |
| `/transactions` | Transações | Privado |
| `/categories` | Categorias | Privado |
| `/reports` | Relatórios | Privado |
| `/goals` | Metas | Privado |
| `/profile` | Perfil | Privado |

---

## 🔐 Autenticação

A arquitetura está preparada para autenticação via **JWT**. O fluxo esperado:

```
Login → Receber Token → Salvar Token → Enviar Bearer Token nas requisições → Acesso às rotas privadas
```

---

## 🌐 Integração com a API

Toda comunicação com o backend é centralizada em `src/services/api.ts`:

```ts
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:8080",
});
```

O backend é desenvolvido em **Java Spring Boot** e expõe endpoints REST para todas as funcionalidades.

---

## 📋 Funcionalidades

### ✅ Implementadas
- [x] Tela de Login com validação
- [x] Tela de Cadastro com transição animada
- [x] Layout privado com Sidebar retrátil
- [x] Header com menu de perfil e logout
- [x] Dashboard com cards de navegação
- [x] Tela de Perfil
- [x] Rotas públicas e privadas

### 🚧 Em Desenvolvimento
- [ ] CRUD de Categorias
- [ ] CRUD de Transações
- [ ] Relatórios com gráficos (Recharts)
- [ ] Metas financeiras
- [ ] Integração completa com JWT
- [ ] Dashboard com dados reais

---

## 📱 Responsividade

O sistema segue a abordagem **Mobile First** e funciona em:

- 📱 Celular
- 📟 Tablet
- 💻 Notebook
- 🖥️ Desktop

---

## 👤 Autor

Desenvolvido como projeto de aprendizado de desenvolvimento Front-end com React + TypeScript.
# HelpDesk Frontend

Interface web do sistema **HelpDesk** — plataforma de chamados de suporte com painéis para **administrador**, **técnico** e **cliente**.

Consome a API REST que fica na pasta `api` (porta `3333` por padrão).

## Repositórios e deploys

- Frontend (este repo): https://github.com/Biurifin023/helpdesk-frontend
- Backend: https://github.com/Biurifin023/helpdesk-api
- App: https://helpdesk-frontend-phi-eight.vercel.app
- API: https://helpdesk-api-xeu1.onrender.com

## Tecnologias

| Tecnologia | Uso |
|---|---|
| **Next.js 16** (App Router) | Framework React |
| **React 19** | UI |
| **TypeScript** | Tipagem |
| **Tailwind CSS 4** | Estilos |
| **React Hook Form** | Formulários |
| **Zod** | Validação no client |
| **@hookform/resolvers** | Integração RHF + Zod |

## O que cada perfil faz

- **Cliente** — criar e acompanhar chamados, editar perfil/avatar/senha
- **Técnico** — ver chamados atribuídos, alterar status, adicionar serviços
- **Admin** — gerenciar técnicos, clientes, serviços e acompanhar todos os chamados

## Estrutura

```text
help-desk/
├── app/
│   ├── (Pages)/
│   │   ├── login/ cadastro/
│   │   ├── admin/
│   │   ├── tecnico/
│   │   └── cliente/
│   ├── layout.tsx      # Metadata / SEO
│   └── globals.css
├── components/         # UI, layout, formulários, tickets
├── lib/
│   ├── api/            # Clients HTTP da API
│   ├── auth.ts         # Sessão (token + cookies de role)
│   └── validations/    # Schemas Zod
├── public/
│   ├── assets/         # Logo e imagens de UI
│   └── og-image.png    # Imagem de compartilhamento (OG/Twitter)
└── proxy.ts            # Proteção de rotas por sessão/role
```

## Pré-requisitos

- Node.js 20+
- npm
- API HelpDesk rodando em `http://localhost:3333` (veja o README da pasta `api`)

## Variáveis de ambiente

Crie `.env.local` na pasta `help-desk`:

```env
# URL da API (obrigatória no browser)
NEXT_PUBLIC_API_URL=http://localhost:3333

# URL pública do front (SEO / Open Graph em produção)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Como rodar

Na pasta `help-desk`:

```bash
npm install
npm run dev
```

App em [http://localhost:3000](http://localhost:3000).

Em outro terminal, suba a API (exemplo com Docker):

```bash
cd ../api
npm run docker:up
```

### Produção local

```bash
npm run build
npm start
```

## Contas para testar

Use as contas criadas pelo seed da API:

| Papel | E-mail | Senha |
|---|---|---|
| Admin | `admin@email.com` | `123456` |
| Técnico | `ana.tecnico@email.com` | `123456` |
| Cliente | cadastre em `/cadastro` | — |

## Scripts

```bash
npm run dev     # desenvolvimento
npm run build   # build de produção
npm start       # serve o build
npm run lint    # ESLint
```

## SEO

Metadata e Open Graph estão em `app/layout.tsx`.

A imagem de compartilhamento fica em:

```text
public/og-image.png
```

Tamanho recomendado: **1200×630**.

## Deploy (produção)

- **Plataforma:** [Vercel](https://vercel.com)
- **URL pública do front:** [https://helpdesk-frontend-phi-eight.vercel.app](https://helpdesk-frontend-phi-eight.vercel.app)
- **API em produção:** [https://helpdesk-api-xeu1.onrender.com](https://helpdesk-api-xeu1.onrender.com)

### Variáveis na Vercel

```env
NEXT_PUBLIC_API_URL=https://helpdesk-api-xeu1.onrender.com
NEXT_PUBLIC_APP_URL=https://helpdesk-frontend-phi-eight.vercel.app
```

Depois de alterar as variáveis, faça um **Redeploy** do projeto.

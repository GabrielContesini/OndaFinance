# Onda Finance — demo de app bancário (frontend)

[![CI](https://github.com/GabrielContesini/OndaFinance/actions/workflows/ci.yml/badge.svg)](https://github.com/GabrielContesini/OndaFinance/actions/workflows/ci.yml)

Aplicação web que simula um banco digital simples, construída como **portfólio / desafio técnico**: arquitetura próxima de produção, UX polida, dados **100% mockados** e persistidos em `localStorage` para parecer um backend real.

**Repositório:** [github.com/GabrielContesini/OndaFinance](https://github.com/GabrielContesini/OndaFinance)

## Visão geral

- **Autenticação mock** com validação (Zod + React Hook Form), sessão persistida (Zustand + `persist`) e rotas públicas/privadas (React Router).
- **Painel** com saldo, limite fictício e extrato; estados de carregamento (incluindo _skeletons_), vazio, erro e sucesso.
- **Transferência** com validação robusta, bloqueio por saldo insuficiente (UI + domínio mock), atualização otimista do cache (React Query) e _toast_ de feedback.
- **Camada HTTP** centralizada em **Axios** com **adapter mock** que simula latência e rotas REST — fácil trocar por API real mantendo os mesmos serviços.
- **Testes (Vitest)** cobrindo fluxo de transferência: sucesso, erro de saldo e _guard_ de schema.

## Stack

| Tecnologia | Uso |
|------------|-----|
| React 19 + TypeScript | UI e tipagem |
| Vite 8 | Dev server e build |
| Tailwind CSS 4 + `@tailwindcss/vite` | Estilos utilitários e tema |
| CVA | Variantes de botões, cards e badges |
| Radix UI + componentes estilo **shadcn/ui** | Primitivos acessíveis (`Slot`, `Label`, `Select`, `Toast`, etc.) |
| React Router 7 | Rotas e layouts |
| TanStack Query | Cache, loading/erro de dados mock |
| Zustand | Sessão e preferência de tema |
| React Hook Form + Zod | Formulários e validação |
| **@hookform/resolvers 3.x** + **Zod 3.x** | Integração estável com RHF (ver decisões técnicas) |
| Axios | Cliente HTTP (adapter mock) |
| Vitest + Testing Library | Testes |

## CI/CD (GitHub Actions)

O workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) roda em **push** e **pull request** para `main`/`master`:

1. `npm ci`  
2. `npm run lint:types` — verificação TypeScript  
3. `npm test` — Vitest  
4. `npm run build` — build de produção  

Isso garante que o que chega na branch principal está tipado, testado e compilando — alinhado ao deploy na **Vercel** (que pode ser configurada para só aceitar deploy se o CI passar, em *Git → Deployment Protection* / branch rules, conforme sua conta).

Também é possível disparar o workflow manualmente em **Actions → CI → Run workflow**.

## Como rodar localmente

Requisitos: **Node.js 20+** (`.nvmrc` na raiz; `engines` no `package.json`).

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal (geralmente `http://localhost:5173`).

**Login demo:** qualquer e-mail válido + senha com **≥ 6 caracteres** (há valores sugeridos na tela).

## Scripts

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Typecheck + build de produção (`dist/`) |
| `npm run preview` | Preview local do build |
| `npm test` | Vitest em modo CI (`run`) |
| `npm run test:watch` | Vitest interativo |
| `npm run test:ui` | UI do Vitest |
| `npm run lint:types` | `tsc --noEmit` |

## Estrutura de pastas

```
src/
  app/           # App shell: providers globais
  pages/         # Telas enxutas (composição)
  components/
    ui/          # Primitivos reutilizáveis (estilo shadcn + CVA)
    layout/      # Shell autenticado (header, nav, tema)
  features/      # Módulos por domínio (auth, dashboard, transfer) + testes
  hooks/         # Hooks de dados (Query), hidratação, tema
  routes/        # Router, redirecionamentos e rota protegida
  services/
    api/         # Cliente Axios + adapter mock
    mock/        # Repositório bancário + seed + persistência
  store/         # Zustand (auth, UI, toast)
  schemas/       # Schemas Zod centralizados
  types/         # Tipos compartilhados
  lib/           # Utilitários (cn, formatação, metadados de extrato)
  styles/        # globals.css (Tailwind v4 + tokens de tema)
```

`components.json` na raiz documenta convenções alinhadas ao ecossistema shadcn (aliases, CSS variables).

## Fluxo principal

1. Usuário acessa `/` → redireciona para `/login` ou `/dashboard` conforme sessão reidratada.
2. **Login** → `POST /api/auth/login` (mock) → Zustand persiste `session` → navega para `/dashboard`.
3. **Dashboard** → `GET /api/banking/dashboard` (mock) → saldo + transações; filtros e busca são apenas cliente.
4. **Transferência** → validação client + `POST /api/banking/transfers` → repositório debita saldo, grava transação, invalida query do painel → _toast_ de sucesso.
5. **Logout** → limpa sessão; dados bancários mock permanecem em `localStorage` (comportamento de “conta neste dispositivo”).

## Decisões técnicas relevantes

- **Adapter Axios:** mantém assinatura `api.get/post` e atraso artificial (~280 ms) para exercitar loading states. Rotas `/api/*` não existem na rede — o adapter intercepta e delega ao `BankingRepository`.
- **Fonte de verdade do extrato:** `BankingRepository` (memória + espelho `localStorage`), carregado no boot. Substitui bem um backend Nest/Spring mantendo a UI agnóstica.
- **React Query:** consulta habilitada só quando autenticado; após transferência, `invalidateQueries` garante consistência com o mock.
- **Saldo na transferência:** Zod valida formato; comparação com saldo atual no `handleSubmit` evita _resolver_ dinâmico frágil com generics. `withBalanceGuard` permanece para testes e reuso futuro.
- **Zod 3 + @hookform/resolvers 3:** o resolver major 5 do hookform empacota imports para `zod/v4/core`. Com **Vite 8 (Rollup/Rolldown)**, árvore só com Zod 3 quebrava o build. Trava-se resolvers **3.9.x** + Zod **3.24.x** para compatibilidade estável; continua sendo a stack “RHF + Zod” pedida.
- **Tema claro/escuro:** preferência em Zustand + `matchMedia` para modo “sistema”; classe `.dark` no `document.documentElement`.
- **Toast:** Zustand mínimo + Radix Toast (um item por vez, auto-dismiss, variantes).

## UX considerada

- Hierarquia clara: saldo em destaque, extrato escaneável, badges por categoria de lançamento.
- Feedback: _skeletons_, toasts, mensagens de erro acionáveis (“tentar novamente”).
- Acessibilidade básica: labels, foco visível (`ring`), componentes Radix, textos em português claro.
- Layout responsivo: navegação compacta em mobile, extrato empilhável.
- Microinterações: transições leves (`animate-slide-up`, `animate-fade-in` definidas no tema).

## Testes

Arquivo: `src/features/transfer/transfer-flow.test.ts`

- Transferência válida atualiza saldo e insere transação.
- Saldo insuficiente gera erro explícito no repositório.
- `withBalanceGuard` + `safeParse` barram valores acima do saldo simulado.
- Caso positivo do guard quando o saldo cobre o valor.

Execute: `npm test`

## Melhorias futuras (fora do escopo atual)

- i18n completo e testes E2E (Playwright).
- Code splitting por rota para reduzir o _chunk_ inicial.
- OpenAPI gerada + MSW para substituir o adapter por contratos estáveis.
- Recuperação de sessão com refresh token (backend real).

---

## Segurança (explicativo — não implementado)

Esta aplicação é **apenas frontend mock**. Em um produto real, mitigações típicas incluiriam:

### Engenharia reversa

- **Não confiar no cliente:** regras de negócio, limites e saldo oficiais só no servidor; o bundle pode sempre ser inspecionado.
- **Ofuscação** do JS dificulta leitura casual, mas não é proteção real; priorizar API segura e secrets fora do cliente.
- **Integridade:** subresource integrity em CDNs e builds reproduzíveis reduzem risco de supply chain.

### Vazamento de dados

- **Transporte:** HTTPS obrigatório (HSTS em produção).
- **Armazenamento local:** tokens sensíveis não devem ficar em `localStorage` sem hardening — preferir **cookies httpOnly** + SameSite em SPAs com backend.
- **Dados em repouso:** criptografia no banco, classificação de dados (LGPD/GDPR), minimização de PII na UI.
- **Logs e analytics:** mascarar contas/nomes em ferramentas de terceiros.
- **CSP, X-Frame-Options, sanitização:** reduzir XSS que poderia exfiltrar sessão.

---

## Deploy (Vercel)

O repositório inclui `vercel.json` com _rewrite_ SPA (`/(.*)` → `/index.html`), pronto para **React Router** em produção.

### Passo a passo (GitHub → Vercel)

1. Repositório: [GabrielContesini/OndaFinance](https://github.com/GabrielContesini/OndaFinance).
2. Acesse [vercel.com](https://vercel.com), faça login e **Add New Project** → importe **OndaFinance**.
3. A Vercel costuma detectar **Vite** automaticamente. Confira:
   - **Build Command:** `npm run build`  
   - **Output Directory:** `dist`  
   - **Install Command:** `npm install` (ou `npm ci` nas opções avançadas, se preferir)
4. **Deploy**. A URL aparece no dashboard, no formato `https://<projeto>.vercel.app`.

Cada _push_ na branch de produção (geralmente `main`) dispara **novo deploy** automaticamente após o import. O **GitHub Actions CI** roda em paralelo no repositório; opcionalmente restrinja merges na `main` até o CI verde (branch protection no GitHub).

**URL de produção (preencha após o primeiro deploy):** _cole aqui o link da Vercel_

---

Licença: uso livre para portfólio e avaliação técnica.

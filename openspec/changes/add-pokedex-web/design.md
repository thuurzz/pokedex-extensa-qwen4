# Design

## Context

Repositório vazio (apenas OpenSpec). Motivação em `proposal.md` - Why. Restrições do projeto (ver `openspec/config.yaml`): monorepo npm workspaces com um único `package-lock.json` na raiz; frontend nunca chama a PokeAPI direto (`apps/web` → `apps/api` → PokeAPI); testes de mapping com mock, sem rede real; TypeScript estrito, ESLint + Prettier; nomes de arquivo kebab-case, componentes React PascalCase.

## Goals / Non-Goals

**Goals:**
- Backend NestJS como proxy fino da PokeAPI com 3 endpoints (`/pokemon`, `/pokemon/:idOrName`, `/pokemon/search`) e camada de mapping testável.
- Frontend Next.js (App Router) com lista paginada, busca e detalhe, consumindo apenas o backend.
- Scaffold reproduzível: `npm install` na raiz + dois scripts de dev.

**Non-Goals (design-level):**
- Cache, rate limiting, fila ou retry de chamadas à PokeAPI.
- Renderização estática/ISR; PoC roda em dev.
- Testes E2E e testes de componente React (apenas unitários de mapping).

## Decisions

### 1. Monorepo: npm workspaces na raiz
`package.json` raiz com `workspaces: ["apps/*"]` e scripts agregados (`npm run dev -w apps/api`). Alternativa descartada: Turborepo/Nx — complexidade desnecessária para PoC de 2 apps.

### 2. HTTP client no backend: `@nestjs/axios` (HttpModule)
Cliente HTTP idiomático do NestJS, injetável e mockável nos testes (jest mock do `HttpService`). Alternativa descartada: `fetch` nativo — menos integrável com o DI do Nest e mais difícil de mockar.

### 3. Busca (`/pokemon/search?q=`) implementada como filtro local
A PokeAPI não possui endpoint de busca por nome. Decisão: o backend busca a listagem completa (`GET /pokemon?limit=20000`) e filtra por substring case-insensitive do `name`, retornando `id`, `name`, `sprite`. Trade-off aceito: uma chamada extra à PokeAPI por busca, sem cache (non-goal). Alternativa descartada: manter índice próprio em memória — violaria "sem persistência/estado" e adicionaria sincronização.

### 4. Sprite derivado do id, sem N+1
O endpoint de lista da PokeAPI só retorna `name` + `url` (sem imagem). Decisão: montar o sprite como `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{id}.png` (convenção estável do repositório oficial de sprites), evitando buscar o detalhe de cada Pokémon para montar a lista.

### 5. Frontend: App Router com Server Components + searchParams
Lista (`/`) e detalhe (`/pokemon/[idOrName]`) como Server Components que buscam dados do backend no servidor; paginação e busca via query string (`?page=`, `?q=`) com `<Link>` e `<form method="get">`. Loading/erro via `loading.tsx` e `error.tsx` por rota. Alternativa descartada: Client Components com react-query/SWR — adiciona dependências e estado global sem ganho no PoC.

### 6. Comunicação web → api via variável de ambiente
`apps/web` usa `API_BASE_URL` (default `http://localhost:3001`). Backend habilita CORS (`app.enableCors()`) para cobrir também chamadas diretas do browser. Portas: api `3001`, web `3000`.

### 7. Testes
Jest em `apps/api`: unitários da camada de mapping (lista → `{id, name, sprite}`; detalhe → domínio completo; busca → filtro) com `HttpService` mockado e fixtures JSON da PokeAPI. Nenhuma chamada de rede nos testes.

## Risks / Trade-offs

- [PokeAPI indisponível ou lenta] → endpoints do backend propagam erro estruturado (502) e a UI exibe estado de erro com retry; sem cache para contornar (non-goal).
- [Busca depende de listar ~1300+ registros] → latência maior na busca; aceitável para PoC, documentado na decisão 3.
- [Convenção de URL do sprite mudar] → URL isolada em uma única função de mapping, fácil de ajustar.
- [PokeAPI pode limitar `limit=20000`] → fallback: paginar internamente até esgotar a lista na busca (decidir na implementação se necessário).

## Migration Plan

N/A — projeto greenfield, sem deploy nem dados existentes.

## Open Questions

- Valor padrão de `limit` na lista (assumido: 20) e tamanho máximo da página — ajustável sem alterar specs.
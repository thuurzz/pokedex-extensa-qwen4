# Proposal

## Why

Precisamos de um PoC funcional de Pokédex web para validar o fluxo completo de um monorepo npm workspaces: frontend Next.js consumindo um backend NestJS que faz proxy da PokeAPI ao vivo. Hoje o repositório está vazio (apenas OpenSpec), então esta mudança estabelece a base do projeto.

## What Changes

- Scaffold do monorepo npm workspaces: `apps/api` (NestJS), `apps/web` (Next.js App Router), README na raiz com instruções de execução.
- Backend NestJS com 3 endpoints proxy da PokeAPI (sem persistência):
  - `GET /pokemon?limit=&offset=` — lista paginada (id, name, sprite)
  - `GET /pokemon/:idOrName` — detalhe (types, stats, abilities, sprite, height, weight)
  - `GET /pokemon/search?q=` — busca por nome (case-insensitive)
- Frontend Next.js com página de lista paginada, busca por nome e página de detalhe.
- Camada de mapping das respostas da PokeAPI com testes unitários usando mock (sem rede real).
- Estados de loading/erro na UI; TypeScript estrito, ESLint + Prettier.

## Capabilities

### New Capabilities

- `pokeapi-proxy`: backend NestJS que faz proxy da PokeAPI ao vivo, mapeando as respostas para o domínio da aplicação (lista, detalhe, busca). Sem persistência de dados.
- `pokemon-listing`: listagem paginada de Pokémon na UI (id, name, sprite), com navegação entre páginas.
- `pokemon-search`: busca de Pokémon por nome (case-insensitive) a partir da UI.
- `pokemon-details`: página de detalhe de um Pokémon (types, stats, abilities, sprite, height, weight).

### Modified Capabilities

Nenhuma — não existem specs anteriores neste projeto.

## Impact

- Novo código em todo o repositório: `apps/api`, `apps/web`, arquivos de configuração na raiz (`package.json` com workspaces, ESLint, Prettier, TypeScript).
- Dependências externas: NestJS e ecossistema Node em `apps/api`; Next.js/React em `apps/web`.
- Dependência externa de runtime: PokeAPI (https://pokeapi.co/api/v2/) acessível ao vivo — única fonte de dados.
- Restrição de arquitetura: o frontend nunca chama a PokeAPI diretamente; todo tráfego passa por `apps/web` → `apps/api` → PokeAPI.

## Non-goals

- Favoritos / lista de favoritos.
- Autenticação ou autorização de usuários.
- Banco de dados ou qualquer persistência própria.
- Cache de respostas da PokeAPI.
- Testes E2E ou integração contra a PokeAPI real (testes de mapping usam mock, sem rede).
- Deploy, CI/CD ou containerização.
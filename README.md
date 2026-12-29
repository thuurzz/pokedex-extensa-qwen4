# Pokédex Web (PoC)

Monorepo npm workspaces com dois apps:

- `apps/api` — backend NestJS (porta 3001): proxy fino da [PokeAPI](https://pokeapi.co), sem persistência.
- `apps/web` — frontend Next.js App Router (porta 3000): lista paginada, busca por nome e detalhe.

Arquitetura: `apps/web` → `apps/api` → PokeAPI. O frontend nunca chama a PokeAPI diretamente.

## Pré-requisitos

- Node.js 20+
- npm 10+

## Instalação

Na raiz do repositório (cria um único `package-lock.json` e instala os dois workspaces):

```bash
npm install
```

## Executando

Dois terminais:

```bash
# Terminal 1 — backend NestJS em http://localhost:3001
npm run dev -w apps/api

# Terminal 2 — frontend Next.js em http://localhost:3000
npm run dev -w apps/web
```

Abra http://localhost:3000 no navegador.

### Variável de ambiente `API_BASE_URL`

O frontend usa `API_BASE_URL` para apontar para o backend (default: `http://localhost:3001`). Para usar outra URL:

```bash
API_BASE_URL=http://localhost:3001 npm run dev -w apps/web
```

O backend também aceita `PORT` para mudar a porta (default: `3001`):

```bash
PORT=3001 npm run dev -w apps/api
```

## Endpoints do backend

- `GET /pokemon?limit=&offset=` — lista paginada (`id`, `name`, `sprite`)
- `GET /pokemon/:idOrName` — detalhe (types, stats, abilities, sprite, height, weight); 404 estruturado se não encontrado
- `GET /pokemon/search?q=` — busca por substring case-insensitive do nome

## Outros scripts (raiz)

| Comando | Descrição |
| --- | --- |
| `npm run build` | build dos dois workspaces |
| `npm test` | testes unitários (apps/api; web não tem testes) |
| `npm run lint` | ESLint em todo o repositório |
| `npm run format` | Prettier escrevendo |
| `npm run format:check` | Prettier verificando |
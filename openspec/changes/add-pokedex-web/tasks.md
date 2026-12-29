# Tasks

## 1. Scaffold do monorepo

- [ ] 1.1 Criar `package.json` raiz com npm workspaces (`apps/*`), scripts agregados e um único `package-lock.json` na raiz; verificar com `npm install` na raiz e `npm ls --workspaces` listando os dois apps
- [ ] 1.2 Configurar TypeScript estrito, ESLint e Prettier na raiz; verificar com `npm run lint` executando sem erros na raiz

## 2. Backend NestJS (apps/api)

- [ ] 2.1 Scaffold do app NestJS em `apps/api` (porta 3001, CORS habilitado, TypeScript estrito); verificar com `npm run build -w apps/api` compilando sem erros
- [ ] 2.2 Implementar camada de mapping da PokeAPI (lista → `{id, name, sprite}` com sprite derivado do id; detalhe → types/stats/abilities/sprite/height/weight) com testes unitários usando `HttpService` mockado e fixtures JSON; verificar com `npm test -w apps/api` passando
- [ ] 2.3 Implementar `GET /pokemon?limit=&offset=` com valores padrão e testes do controller com service mockado; verificar com `npm test -w apps/api`
- [ ] 2.4 Implementar `GET /pokemon/:idOrName` com mapeamento de 404 da PokeAPI para erro estruturado; verificar com testes unitários (`npm test -w apps/api`)
- [ ] 2.5 Implementar `GET /pokemon/search?q=` buscando a listagem completa e filtrando por substring case-insensitive do nome; verificar com testes unitários de filtro (`npm test -w apps/api`)
- [ ] 2.6 Implementar tratamento de falha da PokeAPI (indisponível/5xx → erro estruturado 502, sem dados parciais); verificar com teste unitário (`npm test -w apps/api`)

## 3. Frontend Next.js (apps/web)

- [ ] 3.1 Scaffold do app Next.js (App Router, TypeScript estrito) em `apps/web`; verificar com `npm run build -w apps/web` compilando sem erros
- [ ] 3.2 Criar módulo de cliente HTTP que consome apenas `apps/api` via `API_BASE_URL` (default `http://localhost:3001`), sem nenhuma chamada direta à PokeAPI; verificar com typecheck/build do app
- [ ] 3.3 Implementar página de lista paginada (Server Component lendo `page` de searchParams, controles anterior/próxima via `Link`, exibindo id, nome e sprite); verificar com `npm run build -w apps/web`
- [ ] 3.4 Implementar busca por nome (form GET com `q`, resultados com id/nome/sprite e mensagem de lista vazia); verificar com `npm run build -w apps/web`
- [ ] 3.5 Implementar página de detalhe `/pokemon/[idOrName]` exibindo types, stats (nome e base), abilities, sprite, height e weight, com estado "não encontrado" para 404; verificar com `npm run build -w apps/web`
- [ ] 3.6 Adicionar `loading.tsx` e `error.tsx` nas rotas de lista e detalhe (estados de loading e erro com retry); verificar com `npm run build -w apps/web`

## 4. Integração e polimento

- [ ] 4.1 Executar suíte completa (`npm test` e `npm run lint` na raiz cobrindo os dois workspaces) e verificar que tudo passa sem erros
- [ ] 4.2 Escrever `README.md` na raiz com instruções de execução de cada app (instalação, dev da api na 3001, dev da web na 3000, variável `API_BASE_URL`) e verificar que os comandos documentados batem com os scripts do `package.json`

## Workflow follow-up

- Arquivar a change após os requisitos de revisão do projeto serem satisfeitos.
- Verificar o resultado arquivado.
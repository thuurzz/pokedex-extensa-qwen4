# Spec Delta

## Purpose

Backend NestJS que faz proxy da PokeAPI ao vivo, mapeando as respostas para o domínio da aplicação (lista, detalhe, busca), sem persistir nenhum dado.

## ADDED Requirements

### Requirement: Listagem paginada de Pokémon
O backend SHALL expor `GET /pokemon` com parâmetros `limit` e `offset`, retornando uma lista de Pokémon com `id`, `name` e `sprite` (URL da imagem), mapeada a partir da PokeAPI.

#### Scenario: Lista padrão
- **WHEN** o cliente chama `GET /pokemon?limit=20&offset=0`
- **THEN** o backend retorna 200 com uma lista de até 20 itens, cada um com `id`, `name` e `sprite`

#### Scenario: Parâmetros ausentes usam padrões
- **WHEN** o cliente chama `GET /pokemon` sem `limit` e `offset`
- **THEN** o backend retorna 200 com a primeira página usando valores padrão de paginação

### Requirement: Detalhe de Pokémon
O backend SHALL expor `GET /pokemon/:idOrName`, retornando `types[]`, `stats[{name, base}]`, `abilities[]`, `sprite`, `height` e `weight` do Pokémon identificado por id ou nome.

#### Scenario: Detalhe por nome
- **WHEN** o cliente chama `GET /pokemon/pikachu`
- **THEN** o backend retorna 200 com o objeto completo de detalhe (types, stats, abilities, sprite, height, weight)

#### Scenario: Pokémon inexistente
- **WHEN** o cliente chama `GET /pokemon/nao-existe-999`
- **THEN** o backend retorna 404 com uma resposta de erro estruturada

### Requirement: Busca por nome
O backend SHALL expor `GET /pokemon/search?q=`, retornando resultados de busca por nome, case-insensitive.

#### Scenario: Busca case-insensitive
- **WHEN** o cliente chama `GET /pokemon/search?q=PIKACHU`
- **THEN** o backend retorna 200 com resultados que incluem o Pokémon "pikachu"

#### Scenario: Busca sem resultados
- **WHEN** o cliente chama `GET /pokemon/search?q=zzzzzz`
- **THEN** o backend retorna 200 com uma lista de resultados vazia

### Requirement: Sem persistência
O backend SHALL atuar apenas como proxy: nenhuma resposta da PokeAPI SHALL ser persistida em banco de dados ou armazenamento próprio.

#### Scenario: Requisições não gravam estado
- **WHEN** qualquer um dos endpoints é chamado
- **THEN** o backend responde com dados mapeados da PokeAPI ao vivo e não grava nada em armazenamento persistente

### Requirement: Falha da fonte de dados
O backend SHALL tratar falhas da PokeAPI: quando a fonte estiver indisponível ou retornar erro, o backend SHALL responder com código de erro adequado (não 200 com dados inválidos).

#### Scenario: PokeAPI indisponível
- **WHEN** a PokeAPI não responde ou retorna erro 5xx
- **THEN** o backend retorna um erro estruturado (ex.: 502) sem dados parciais
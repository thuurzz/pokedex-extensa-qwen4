# Spec Delta

## Purpose

Busca de Pokémon por nome na UI do frontend Next.js, consumindo o endpoint de busca do backend, com resultados exibidos em lista e estados de loading, vazio e erro.

## ADDED Requirements

### Requirement: Busca por nome
A UI SHALL permitir que o usuário digite um termo de busca e consulte o backend (`GET /pokemon/search?q=`), exibindo os Pokémon retornados com `id`, `name` e `sprite`.

#### Scenario: Busca com resultados
- **WHEN** o usuário informa um termo que corresponde a um ou mais Pokémon e submete a busca
- **THEN** a UI exibe os Pokémon encontrados com id, nome e sprite

#### Scenario: Busca sem resultados
- **WHEN** o usuário informa um termo sem correspondência e submete a busca
- **THEN** a UI exibe uma mensagem indicando que nenhum Pokémon foi encontrado

### Requirement: Busca case-insensitive
A UI SHALL tratar o termo de busca de forma case-insensitive, delegando a normalização ao backend.

#### Scenario: Termo em maiúsculas
- **WHEN** o usuário busca por "PIKACHU"
- **THEN** a UI exibe os mesmos resultados que exibiria para "pikachu"

### Requirement: Estados de loading e erro na busca
A UI SHALL exibir um estado de loading enquanto a busca está em andamento e uma mensagem de erro quando a requisição falhar.

#### Scenario: Busca em andamento
- **WHEN** a requisição de busca está em andamento
- **THEN** a UI exibe um indicador de loading

#### Scenario: Falha na requisição de busca
- **WHEN** a requisição de busca falha (backend indisponível ou erro)
- **THEN** a UI exibe uma mensagem de erro e permite tentar novamente
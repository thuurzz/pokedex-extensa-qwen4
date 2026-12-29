# Spec Delta

## Purpose

Página de detalhe de um Pokémon na UI do frontend Next.js, exibindo types, stats, abilities, sprite, height e weight obtidos do backend, com estados de loading e de não encontrado.

## ADDED Requirements

### Requirement: Exibição do detalhe
A UI SHALL exibir, para um Pokémon selecionado, seus `types[]`, `stats[{name, base}]`, `abilities[]`, `sprite` (imagem), `height` e `weight`, dados fornecidos pelo backend.

#### Scenario: Detalhe carregado com sucesso
- **WHEN** o usuário acessa a página de detalhe de um Pokémon válido
- **THEN** a UI exibe types, stats (nome e base), abilities, sprite, height e weight

### Requirement: Navegação da lista para o detalhe
A UI SHALL permitir que o usuário clique em um item da lista ou da busca para abrir a página de detalhe do Pokémon correspondente.

#### Scenario: Clique em um item da lista
- **WHEN** o usuário clica em um Pokémon exibido na lista
- **THEN** a UI navega para a página de detalhe daquele Pokémon

### Requirement: Pokémon não encontrado
A UI SHALL exibir uma mensagem de erro quando o backend responder 404 (Pokémon inexistente).

#### Scenario: Detalhe inexistente
- **WHEN** a página de detalhe é acessada para um Pokémon que não existe
- **THEN** a UI exibe uma mensagem de "não encontrado" sem quebrar a página

### Requirement: Estado de loading no detalhe
A UI SHALL exibir um estado de loading enquanto o detalhe carrega.

#### Scenario: Detalhe em carregamento
- **WHEN** a requisição do detalhe está em andamento
- **THEN** a UI exibe um indicador de loading
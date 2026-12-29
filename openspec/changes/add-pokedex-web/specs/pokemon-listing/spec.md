# Spec Delta

## Purpose

Listagem paginada de Pokémon na UI do frontend Next.js, exibindo id, nome e sprite de cada Pokémon, com navegação entre páginas e estados de loading/erro.

## ADDED Requirements

### Requirement: Exibição da lista
A UI SHALL exibir a lista de Pokémon retornada pelo backend, mostrando para cada item o `id`, o `name` e o `sprite` (imagem).

#### Scenario: Lista carregada com sucesso
- **WHEN** o usuário acessa a página inicial e a lista carrega com sucesso
- **THEN** a UI exibe os Pokémon com id, nome e sprite visíveis para cada item

### Requirement: Paginação
A UI SHALL permitir navegar entre páginas da lista (anterior/próxima), solicitando ao backend o intervalo correspondente via `limit` e `offset`.

#### Scenario: Avançar para a próxima página
- **WHEN** o usuário clica no controle de próxima página
- **THEN** a UI busca e exibe o próximo conjunto de Pokémon (offset incrementado)

#### Scenario: Voltar para a página anterior
- **WHEN** o usuário está em uma página após a primeira e clica em página anterior
- **THEN** a UI busca e exibe o conjunto anterior de Pokémon

### Requirement: Estados de loading e erro
A UI SHALL exibir um estado de loading enquanto a lista carrega e uma mensagem de erro quando a requisição ao backend falhar.

#### Scenario: Carregamento em andamento
- **WHEN** a requisição da lista está em andamento
- **THEN** a UI exibe um indicador de loading

#### Scenario: Falha na requisição
- **WHEN** a requisição da lista falha (backend indisponível ou erro)
- **THEN** a UI exibe uma mensagem de erro e permite tentar novamente
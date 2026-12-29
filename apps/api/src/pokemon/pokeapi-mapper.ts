import { PokeApiNamedResource, PokeApiPagination, PokeApiPokemon } from './pokeapi.types';
import { PokemonDetail, PokemonSummary } from './pokemon.types';

const SPRITE_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export function buildSpriteUrl(id: number): string {
  return `${SPRITE_BASE_URL}/${id}.png`;
}

export function extractIdFromPokemonUrl(url: string): number {
  const match = /\/pokemon\/(\d+)\/?$/.exec(url);
  if (!match) {
    throw new Error(`URL da PokeAPI sem id de Pokémon: ${url}`);
  }
  return Number(match[1]);
}

export function mapListResult(result: PokeApiNamedResource): PokemonSummary {
  const id = extractIdFromPokemonUrl(result.url);
  return { id, name: result.name, sprite: buildSpriteUrl(id) };
}

export function mapPokemonListResponse(pagination: PokeApiPagination): PokemonSummary[] {
  return pagination.results.map(mapListResult);
}

export function mapPokemonDetail(pokemon: PokeApiPokemon): PokemonDetail {
  return {
    id: pokemon.id,
    name: pokemon.name,
    types: pokemon.types.map((typeSlot) => typeSlot.type.name),
    stats: pokemon.stats.map((statEntry) => ({ name: statEntry.stat.name, base: statEntry.base_stat })),
    abilities: pokemon.abilities.map((abilitySlot) => abilitySlot.ability.name),
    sprite: pokemon.sprites.front_default ?? buildSpriteUrl(pokemon.id),
    height: pokemon.height,
    weight: pokemon.weight,
  };
}

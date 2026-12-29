import detailFixture from './__fixtures__/pokemon-detail.json';
import listFixture from './__fixtures__/pokemon-list.json';
import {
  buildSpriteUrl,
  extractIdFromPokemonUrl,
  mapPokemonDetail,
  mapPokemonListResponse,
} from './pokeapi-mapper';
import { PokeApiPokemon, PokeApiPagination } from './pokeapi.types';

const SPRITE_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

const listResponse = listFixture as PokeApiPagination;
const detailResponse = detailFixture as PokeApiPokemon;

describe('pokeapi-mapper', () => {
  describe('buildSpriteUrl', () => {
    it('deriva a URL do sprite a partir do id', () => {
      expect(buildSpriteUrl(25)).toBe(`${SPRITE_BASE_URL}/25.png`);
    });
  });

  describe('extractIdFromPokemonUrl', () => {
    it('extrai o id do url da PokeAPI', () => {
      expect(extractIdFromPokemonUrl('https://pokeapi.co/api/v2/pokemon/25/')).toBe(25);
    });

    it('lança erro para url sem id de Pokémon', () => {
      expect(() => extractIdFromPokemonUrl('https://pokeapi.co/api/v2/pokemon')).toThrow();
    });
  });

  describe('mapPokemonListResponse', () => {
    it('mapeia a lista para {id, name, sprite} com sprite derivado do id', () => {
      const summaries = mapPokemonListResponse(listResponse);

      expect(summaries).toEqual([
        { id: 1, name: 'bulbasaur', sprite: `${SPRITE_BASE_URL}/1.png` },
        { id: 2, name: 'ivysaur', sprite: `${SPRITE_BASE_URL}/2.png` },
        { id: 25, name: 'pikachu', sprite: `${SPRITE_BASE_URL}/25.png` },
      ]);
    });
  });

  describe('mapPokemonDetail', () => {
    it('mapeia detalhe completo (types, stats, abilities, sprite, height, weight)', () => {
      expect(mapPokemonDetail(detailResponse)).toEqual({
        id: 25,
        name: 'pikachu',
        types: ['electric'],
        stats: [
          { name: 'hp', base: 35 },
          { name: 'attack', base: 55 },
          { name: 'speed', base: 90 },
        ],
        abilities: ['static', 'lightning-rod'],
        sprite: `${SPRITE_BASE_URL}/25.png`,
        height: 4,
        weight: 60,
      });
    });

    it('usa sprite derivado do id quando front_default é null', () => {
      const withoutSprite = { ...detailResponse, sprites: { front_default: null } };

      expect(mapPokemonDetail(withoutSprite).sprite).toBe(`${SPRITE_BASE_URL}/25.png`);
    });
  });
});

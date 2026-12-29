export interface PokeApiNamedResource {
  name: string;
  url: string;
}

export interface PokeApiPagination {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokeApiNamedResource[];
}

export interface PokeApiTypeSlot {
  slot: number;
  type: PokeApiNamedResource;
}

export interface PokeApiStatEntry {
  base_stat: number;
  effort: number;
  stat: PokeApiNamedResource;
}

export interface PokeApiAbilitySlot {
  slot: number;
  is_hidden: boolean;
  ability: PokeApiNamedResource;
}

export interface PokeApiSprites {
  front_default: string | null;
}

export interface PokeApiPokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokeApiTypeSlot[];
  stats: PokeApiStatEntry[];
  abilities: PokeApiAbilitySlot[];
  sprites: PokeApiSprites;
}

export interface PokemonSummary {
  id: number;
  name: string;
  sprite: string;
}

export interface PokemonStat {
  name: string;
  base: number;
}

export interface PokemonDetail {
  id: number;
  name: string;
  types: string[];
  stats: PokemonStat[];
  abilities: string[];
  sprite: string;
  height: number;
  weight: number;
}

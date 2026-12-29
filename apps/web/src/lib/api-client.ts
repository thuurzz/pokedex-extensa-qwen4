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

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

const API_BASE_URL = process.env.API_BASE_URL ?? 'http://localhost:3001';

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new ApiError(response.status, `Falha ao consultar ${path} (HTTP ${response.status})`);
  }
  return (await response.json()) as T;
}

export function fetchPokemonList(limit: number, offset: number): Promise<PokemonSummary[]> {
  return request<PokemonSummary[]>(`/pokemon?limit=${limit}&offset=${offset}`);
}

export function fetchPokemonSearch(query: string): Promise<PokemonSummary[]> {
  return request<PokemonSummary[]>(`/pokemon/search?q=${encodeURIComponent(query)}`);
}

export function fetchPokemonDetail(idOrName: string): Promise<PokemonDetail> {
  return request<PokemonDetail>(`/pokemon/${encodeURIComponent(idOrName)}`);
}

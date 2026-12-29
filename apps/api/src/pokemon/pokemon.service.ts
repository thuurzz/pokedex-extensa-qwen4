import {
  BadGatewayException,
  HttpException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig, isAxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';
import { mapPokemonDetail, mapPokemonListResponse } from './pokeapi-mapper';
import { PokeApiPagination, PokeApiPokemon } from './pokeapi.types';
import { PokemonDetail, PokemonSummary } from './pokemon.types';

const SEARCH_LIST_LIMIT = 20_000;

@Injectable()
export class PokemonService {
  private readonly logger = new Logger(PokemonService.name);

  constructor(private readonly httpService: HttpService) {}

  async list(limit: number, offset: number): Promise<PokemonSummary[]> {
    const pagination = await this.request<PokeApiPagination>('/pokemon', {
      params: { limit, offset },
    });
    return mapPokemonListResponse(pagination);
  }

  async detail(idOrName: string): Promise<PokemonDetail> {
    const pokemon = await this.request<PokeApiPokemon>(
      `/pokemon/${encodeURIComponent(idOrName.toLowerCase())}`,
    );
    return mapPokemonDetail(pokemon);
  }

  async search(query: string): Promise<PokemonSummary[]> {
    const pagination = await this.request<PokeApiPagination>('/pokemon', {
      params: { limit: SEARCH_LIST_LIMIT, offset: 0 },
    });
    const normalizedQuery = query.trim().toLowerCase();
    return mapPokemonListResponse(pagination).filter((pokemon) =>
      pokemon.name.includes(normalizedQuery),
    );
  }

  private async request<T>(path: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await firstValueFrom(this.httpService.get<T>(path, config ?? {}));
      return response.data;
    } catch (error: unknown) {
      throw this.toHttpException(error, path);
    }
  }

  private toHttpException(error: unknown, path: string): HttpException {
    if (isAxiosError(error)) {
      const status = error.response?.status;
      if (status === 404) {
        return new NotFoundException({
          statusCode: 404,
          error: 'Not Found',
          message: `Pokémon não encontrado na PokeAPI (${path})`,
        });
      }
      this.logger.error(`Falha ao consultar PokeAPI (${path}): ${error.message}`);
    } else {
      this.logger.error(`Erro inesperado ao consultar PokeAPI (${path})`, error);
    }
    return new BadGatewayException({
      statusCode: 502,
      error: 'Bad Gateway',
      message: 'PokeAPI indisponível ou retornou erro',
    });
  }
}

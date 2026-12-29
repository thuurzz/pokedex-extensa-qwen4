import { BadRequestException, Controller, Get, Param, Query } from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { PokemonDetail, PokemonSummary } from './pokemon.types';

const DEFAULT_LIMIT = 20;
const DEFAULT_OFFSET = 0;

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  async list(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ): Promise<PokemonSummary[]> {
    return this.pokemonService.list(
      parseIntegerParam(limit, DEFAULT_LIMIT),
      parseIntegerParam(offset, DEFAULT_OFFSET),
    );
  }

  @Get('search')
  async search(@Query('q') query?: string): Promise<PokemonSummary[]> {
    if (!query || query.trim() === '') {
      throw new BadRequestException({
        statusCode: 400,
        error: 'Bad Request',
        message: "Parâmetro 'q' é obrigatório para busca",
      });
    }
    return this.pokemonService.search(query);
  }

  @Get(':idOrName')
  async detail(@Param('idOrName') idOrName: string): Promise<PokemonDetail> {
    return this.pokemonService.detail(idOrName);
  }
}

function parseIntegerParam(value: string | undefined, fallback: number): number {
  if (value === undefined || value.trim() === '') {
    return fallback;
  }
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : fallback;
}

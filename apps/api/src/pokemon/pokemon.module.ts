import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PokemonController } from './pokemon.controller';
import { PokemonService } from './pokemon.service';

const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';
const POKEAPI_TIMEOUT_MS = 10_000;

@Module({
  imports: [
    HttpModule.register({
      baseURL: POKEAPI_BASE_URL,
      timeout: POKEAPI_TIMEOUT_MS,
    }),
  ],
  controllers: [PokemonController],
  providers: [PokemonService],
})
export class PokemonModule {}

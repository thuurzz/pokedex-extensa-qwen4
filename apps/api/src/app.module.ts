import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { PokemonModule } from './pokemon/pokemon.module';

const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';
const POKEAPI_TIMEOUT_MS = 10_000;

@Module({
  imports: [
    HttpModule.register({
      baseURL: POKEAPI_BASE_URL,
      timeout: POKEAPI_TIMEOUT_MS,
    }),
    PokemonModule,
  ],
})
export class AppModule {}

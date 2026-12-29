import { BadGatewayException, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Test } from '@nestjs/testing';
import { AxiosError, AxiosResponse } from 'axios';
import { of, throwError } from 'rxjs';
import detailFixture from './__fixtures__/pokemon-detail.json';
import listFixture from './__fixtures__/pokemon-list.json';
import { PokemonService } from './pokemon.service';

const SPRITE_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

function createAxiosError(status: number | undefined): AxiosError {
  const response =
    status === undefined
      ? undefined
      : ({
          status,
          statusText: 'Error',
          headers: {},
          config: {},
          data: null,
        } as unknown as AxiosResponse);
  return new AxiosError(
    'Request failed',
    status === undefined ? 'ERR_NETWORK' : 'ERR_BAD_RESPONSE',
    undefined,
    undefined,
    response,
  );
}

describe('PokemonService', () => {
  let service: PokemonService;
  const httpGet = jest.fn();

  beforeEach(async () => {
    httpGet.mockReset();
    const moduleRef = await Test.createTestingModule({
      providers: [PokemonService, { provide: HttpService, useValue: { get: httpGet } }],
    }).compile();

    service = moduleRef.get(PokemonService);
  });

  describe('list', () => {
    it('consulta /pokemon com limit e offset e mapeia a lista', async () => {
      httpGet.mockReturnValue(of({ data: listFixture }));

      const result = await service.list(20, 0);

      expect(httpGet).toHaveBeenCalledWith('/pokemon', { params: { limit: 20, offset: 0 } });
      expect(result).toEqual([
        { id: 1, name: 'bulbasaur', sprite: `${SPRITE_BASE_URL}/1.png` },
        { id: 2, name: 'ivysaur', sprite: `${SPRITE_BASE_URL}/2.png` },
        { id: 25, name: 'pikachu', sprite: `${SPRITE_BASE_URL}/25.png` },
      ]);
    });
  });

  describe('detail', () => {
    it('consulta /pokemon/:idOrName em minúsculas e mapeia o detalhe', async () => {
      httpGet.mockReturnValue(of({ data: detailFixture }));

      const result = await service.detail('Pikachu');

      expect(httpGet).toHaveBeenCalledWith('/pokemon/pikachu', {});
      expect(result).toMatchObject({
        id: 25,
        name: 'pikachu',
        types: ['electric'],
        height: 4,
        weight: 60,
      });
    });

    it('mapeia 404 da PokeAPI para erro estruturado 404', async () => {
      httpGet.mockReturnValue(throwError(() => createAxiosError(404)));

      await expect(service.detail('nao-existe-999')).rejects.toMatchObject({
        response: { statusCode: 404, error: 'Not Found' },
      });
      await expect(service.detail('nao-existe-999')).rejects.toBeInstanceOf(NotFoundException);
    });
  });

  describe('search', () => {
    it('busca a listagem completa e filtra por substring case-insensitive', async () => {
      httpGet.mockReturnValue(of({ data: listFixture }));

      const result = await service.search('PIKACHU');

      expect(httpGet).toHaveBeenCalledWith('/pokemon', { params: { limit: 20_000, offset: 0 } });
      expect(result.map((pokemon) => pokemon.name)).toContain('pikachu');
    });

    it('retorna lista vazia quando nenhum nome corresponde', async () => {
      httpGet.mockReturnValue(of({ data: listFixture }));

      const result = await service.search('zzzzzz');

      expect(result).toEqual([]);
    });
  });

  describe('falha da PokeAPI', () => {
    it('mapeia erro 5xx da PokeAPI para erro estruturado 502 sem dados parciais', async () => {
      httpGet.mockReturnValue(throwError(() => createAxiosError(503)));

      await expect(service.list(20, 0)).rejects.toMatchObject({
        response: { statusCode: 502, error: 'Bad Gateway' },
      });
      await expect(service.list(20, 0)).rejects.toBeInstanceOf(BadGatewayException);
    });

    it('mapeia indisponibilidade (sem resposta) para erro estruturado 502', async () => {
      httpGet.mockReturnValue(throwError(() => createAxiosError(undefined)));

      await expect(service.detail('pikachu')).rejects.toBeInstanceOf(BadGatewayException);
      await expect(service.detail('pikachu')).rejects.toMatchObject({
        response: { statusCode: 502 },
      });
    });
  });
});

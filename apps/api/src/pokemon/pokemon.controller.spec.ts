import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PokemonController } from './pokemon.controller';
import { PokemonService } from './pokemon.service';
import { PokemonDetail, PokemonSummary } from './pokemon.types';

const SPRITE_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

describe('PokemonController', () => {
  let controller: PokemonController;
  const serviceMock = {
    list: jest.fn(),
    detail: jest.fn(),
    search: jest.fn(),
  };

  const summaries: PokemonSummary[] = [
    { id: 25, name: 'pikachu', sprite: `${SPRITE_BASE_URL}/25.png` },
  ];

  const detail: PokemonDetail = {
    id: 25,
    name: 'pikachu',
    types: ['electric'],
    stats: [{ name: 'hp', base: 35 }],
    abilities: ['static'],
    sprite: `${SPRITE_BASE_URL}/25.png`,
    height: 4,
    weight: 60,
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const moduleRef = await Test.createTestingModule({
      controllers: [PokemonController],
      providers: [{ provide: PokemonService, useValue: serviceMock }],
    }).compile();

    controller = moduleRef.get(PokemonController);
  });

  describe('GET /pokemon', () => {
    it('usa valores padrão (limit=20, offset=0) quando parâmetros ausentes', async () => {
      serviceMock.list.mockResolvedValue(summaries);

      const result = await controller.list(undefined, undefined);

      expect(serviceMock.list).toHaveBeenCalledWith(20, 0);
      expect(result).toEqual(summaries);
    });

    it('repassa limit e offset explícitos', async () => {
      serviceMock.list.mockResolvedValue(summaries);

      await controller.list('10', '20');

      expect(serviceMock.list).toHaveBeenCalledWith(10, 20);
    });

    it('usa padrões para valores inválidos', async () => {
      serviceMock.list.mockResolvedValue(summaries);

      await controller.list('abc', '-5');

      expect(serviceMock.list).toHaveBeenCalledWith(20, 0);
    });
  });

  describe('GET /pokemon/search', () => {
    it('delega a busca para o service', async () => {
      serviceMock.search.mockResolvedValue(summaries);

      const result = await controller.search('pikachu');

      expect(serviceMock.search).toHaveBeenCalledWith('pikachu');
      expect(result).toEqual(summaries);
    });

    it('retorna 400 estruturado quando q ausente ou vazio', async () => {
      await expect(controller.search(undefined)).rejects.toBeInstanceOf(BadRequestException);
      await expect(controller.search('')).rejects.toMatchObject({
        response: { statusCode: 400 },
      });
    });
  });

  describe('GET /pokemon/:idOrName', () => {
    it('delega o detalhe para o service', async () => {
      serviceMock.detail.mockResolvedValue(detail);

      const result = await controller.detail('pikachu');

      expect(serviceMock.detail).toHaveBeenCalledWith('pikachu');
      expect(result).toEqual(detail);
    });
  });
});

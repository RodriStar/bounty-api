import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';
import { PiratesService } from './pirates.service';
import { Pirate } from './schemas/pirate.schema';

const mockPiratesArray = [
  {
    _id: '64a1f2c3e4b5d6f7a8b9c0aa',
    nombre: 'Monkey D. Luffy',
    tripulacion: 'Sombrero de Paja',
    tieneFrutaDelDiablo: true,
  },
  {
    _id: '64a1f2c3e4b5d6f7a8b9c0bb',
    nombre: 'Roronoa Zoro',
    tripulacion: 'Sombrero de Paja',
    tieneFrutaDelDiablo: false,
  },
];

const mockPirateModel = {
  find: jest.fn(),
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
};

describe('PiratesService', () => {
  let service: PiratesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PiratesService,
        {
          provide: getModelToken(Pirate.name),
          useValue: mockPirateModel,
        },
      ],
    }).compile();

    service = module.get<PiratesService>(PiratesService);
  });

  afterEach(() => jest.clearAllMocks());

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('findAll()', () => {
    it('debería retornar todos los piratas', async () => {
      mockPirateModel.find.mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockPiratesArray),
      });

      const result = await service.findAll();

      expect(result).toHaveLength(2);
      expect(result[0].nombre).toBe('Monkey D. Luffy');
    });
  });

  describe('findOne()', () => {
    it('debería lanzar NotFoundException para un ID inexistente', async () => {
      const id = '000000000000000000000000';

      mockPirateModel.findById.mockReturnValue({
        exec: jest.fn().mockResolvedValue(null),
      });

      await expect(service.findOne(id)).rejects.toThrow(NotFoundException);
      await expect(service.findOne(id)).rejects.toThrow(
        `Pirata con ID "${id}" no encontrado.`,
      );
    });

    it('debería retornar el pirata cuando el ID existe', async () => {
      const mockPirate = mockPiratesArray[0];

      mockPirateModel.findById.mockReturnValue({
        exec: jest.fn().mockResolvedValue(mockPirate),
      });

      const result = await service.findOne(mockPirate._id);
      expect(result).toEqual(mockPirate);
    });
  });
});

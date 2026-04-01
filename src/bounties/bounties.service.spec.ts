import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { NotFoundException } from '@nestjs/common';
import { BountiesService } from './bounties.service';
import { Bounty } from './schemas/bounty.schema';
import { BountyStatus } from '../common/enums/bounty-status.enum';

// ============================================================
// 🧪 MOCK del modelo Mongoose — sin conexión real a MongoDB
// ============================================================

/**
 * Datos de prueba que simulan documentos devueltos por Mongoose.
 * Usamos objetos planos; en producción serían HydratedDocument<Bounty>.
 */
const mockBountyArray = [
  {
    _id: '64a1f2c3e4b5d6f7a8b9c0d1',
    cantidadBellys: 300_000_000,
    estado: BountyStatus.WANTED,
    pirata: {
      _id: '64a1f2c3e4b5d6f7a8b9c0aa',
      nombre: 'Monkey D. Luffy',
      tripulacion: 'Sombrero de Paja',
      tieneFrutaDelDiablo: true,
    },
  },
  {
    _id: '64a1f2c3e4b5d6f7a8b9c0d2',
    cantidadBellys: 660_000_000,
    estado: BountyStatus.WANTED,
    pirata: {
      _id: '64a1f2c3e4b5d6f7a8b9c0bb',
      nombre: 'Roronoa Zoro',
      tripulacion: 'Sombrero de Paja',
      tieneFrutaDelDiablo: false,
    },
  },
];

/**
 * Mock del modelo Mongoose.
 * Cada método encadena .populate() y .exec() para imitar la API fluida de Mongoose.
 * jest.fn() permite espiar llamadas y controlar valores de retorno por prueba.
 */
const mockBountyModel = {
  find: jest.fn(),
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
  // El constructor del modelo (new this.bountyModel(...)) se simula abajo
};

// ============================================================
// 🏴‍☠️ Suite de pruebas: BountiesService
// ============================================================
describe('BountiesService', () => {
  let service: BountiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BountiesService,
        {
          // Reemplazamos el modelo real de Mongoose con nuestro mock
          provide: getModelToken(Bounty.name),
          useValue: mockBountyModel,
        },
      ],
    }).compile();

    service = module.get<BountiesService>(BountiesService);
  });

  // Limpiamos los mocks entre pruebas para evitar contaminación de estado
  afterEach(() => {
    jest.clearAllMocks();
  });

  // ----------------------------------------------------------
  // Prueba 1: El servicio debe estar definido
  // ----------------------------------------------------------
  describe('Definición del servicio', () => {
    it('debería estar definido', () => {
      expect(service).toBeDefined();
    });
  });

  // ----------------------------------------------------------
  // Prueba 2: findAll() debe retornar un arreglo de recompensas
  // ----------------------------------------------------------
  describe('findAll()', () => {
    it('debería retornar un arreglo con todas las recompensas populadas', async () => {
      // Simulamos la cadena: .find().populate('pirata').exec()
      mockBountyModel.find.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(mockBountyArray),
        }),
      });

      const result = await service.findAll();

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(2);
      expect(result[0].cantidadBellys).toBe(300_000_000);
      expect(result[1].pirata['nombre']).toBe('Roronoa Zoro');
      expect(mockBountyModel.find).toHaveBeenCalledTimes(1);
    });

    it('debería retornar un arreglo vacío si no hay recompensas', async () => {
      mockBountyModel.find.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue([]),
        }),
      });

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  // ----------------------------------------------------------
  // Prueba 3: findOne() debe lanzar NotFoundException si el ID no existe
  // ----------------------------------------------------------
  describe('findOne()', () => {
    it('debería lanzar NotFoundException cuando el ID no existe', async () => {
      const idInexistente = '000000000000000000000000';

      // Forzamos al mock a devolver null — simula que Mongoose no encontró nada
      mockBountyModel.findById.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(null),
        }),
      });

      // Verificamos que el servicio lanza la excepción correcta
      await expect(service.findOne(idInexistente)).rejects.toThrow(
        NotFoundException,
      );

      await expect(service.findOne(idInexistente)).rejects.toThrow(
        `Recompensa con ID "${idInexistente}" no encontrada.`,
      );
    });

    it('debería retornar la recompensa cuando el ID existe', async () => {
      const mockBounty = mockBountyArray[0];

      mockBountyModel.findById.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(mockBounty),
        }),
      });

      const result = await service.findOne(mockBounty._id);

      expect(result).toEqual(mockBounty);
      expect(result.estado).toBe(BountyStatus.WANTED);
    });
  });

  // ----------------------------------------------------------
  // Prueba 4 (bonus): findActive() debe retornar solo carteles 'Wanted'
  // ----------------------------------------------------------
  describe('findActive()', () => {
    it('debería retornar solo las recompensas con estado Wanted', async () => {
      const soloWanted = mockBountyArray.filter(
        (b) => b.estado === BountyStatus.WANTED,
      );

      mockBountyModel.find.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(soloWanted),
        }),
      });

      const result = await service.findActive();

      expect(result.every((b) => b.estado === BountyStatus.WANTED)).toBe(true);
      expect(mockBountyModel.find).toHaveBeenCalledWith({
        estado: BountyStatus.WANTED,
      });
    });
  });

  // ----------------------------------------------------------
  // Prueba 5 (bonus): update() debe lanzar NotFoundException si el ID no existe
  // ----------------------------------------------------------
  describe('update()', () => {
    it('debería lanzar NotFoundException cuando se intenta actualizar un ID inexistente', async () => {
      const idInexistente = '000000000000000000000000';

      mockBountyModel.findByIdAndUpdate.mockReturnValue({
        populate: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValue(null),
        }),
      });

      await expect(
        service.update(idInexistente, { estado: BountyStatus.CAPTURED }),
      ).rejects.toThrow(NotFoundException);
    });
  });
});

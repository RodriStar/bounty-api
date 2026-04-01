import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pirate, PirateDocument } from './schemas/pirate.schema';
import { CreatePirateDto } from './dto/create-pirate.dto';
import { UpdatePirateDto } from './dto/update-pirate.dto';

@Injectable()
export class PiratesService {
  constructor(
    @InjectModel(Pirate.name)
    private readonly pirateModel: Model<PirateDocument>,
  ) {}

  async create(createPirateDto: CreatePirateDto): Promise<PirateDocument> {
    const newPirate = new this.pirateModel(createPirateDto);
    return newPirate.save();
  }

  async findAll(): Promise<PirateDocument[]> {
    return this.pirateModel.find().exec();
  }

  async findOne(id: string): Promise<PirateDocument> {
    const pirate = await this.pirateModel.findById(id).exec();
    if (!pirate) {
      throw new NotFoundException(`Pirata con ID "${id}" no encontrado.`);
    }
    return pirate;
  }

  async update(
    id: string,
    updatePirateDto: UpdatePirateDto,
  ): Promise<PirateDocument> {
    const updated = await this.pirateModel
      .findByIdAndUpdate(id, updatePirateDto, { new: true })
      .exec();
    if (!updated) {
      throw new NotFoundException(
        `No se puede actualizar: Pirata con ID "${id}" no encontrado.`,
      );
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.pirateModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(
        `No se puede eliminar: Pirata con ID "${id}" no encontrado.`,
      );
    }
    return { message: `Pirata "${deleted.nombre}" eliminado del registro.` };
  }
}

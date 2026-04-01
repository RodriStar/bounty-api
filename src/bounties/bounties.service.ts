import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Bounty, BountyDocument } from './schemas/bounty.schema';
import { CreateBountyDto } from './dto/create-bounty.dto';
import { UpdateBountyDto } from './dto/update-bounty.dto';
import { BountyStatus } from '../common/enums/bounty-status.enum';

@Injectable()
export class BountiesService {
  constructor(
    @InjectModel(Bounty.name)
    private readonly bountyModel: Model<BountyDocument>,
  ) {}

  async create(createBountyDto: CreateBountyDto): Promise<BountyDocument> {
    const newBounty = new this.bountyModel(createBountyDto);
    return newBounty.save();
  }

  /**
   * Devuelve todas las recompensas con los datos del pirata populados.
   */
  async findAll(): Promise<BountyDocument[]> {
    return this.bountyModel
      .find()
      .populate('pirata') // 🔗 Sustituye el ObjectId por el documento completo
      .exec();
  }

  /**
   * Devuelve solo los carteles con estado 'Wanted'.
   */
  async findActive(): Promise<BountyDocument[]> {
    return this.bountyModel
      .find({ estado: BountyStatus.WANTED })
      .populate('pirata')
      .exec();
  }

  async findOne(id: string): Promise<BountyDocument> {
    const bounty = await this.bountyModel
      .findById(id)
      .populate('pirata')
      .exec();
    if (!bounty) {
      throw new NotFoundException(`Recompensa con ID "${id}" no encontrada.`);
    }
    return bounty;
  }

  async update(
    id: string,
    updateBountyDto: UpdateBountyDto,
  ): Promise<BountyDocument> {
    const updated = await this.bountyModel
      .findByIdAndUpdate(id, updateBountyDto, { new: true })
      .populate('pirata')
      .exec();
    if (!updated) {
      throw new NotFoundException(
        `No se puede actualizar: Recompensa con ID "${id}" no encontrada.`,
      );
    }
    return updated;
  }

  async remove(id: string): Promise<{ message: string }> {
    const deleted = await this.bountyModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(
        `No se puede eliminar: Recompensa con ID "${id}" no encontrada.`,
      );
    }
    return {
      message: `Cartel de recompensa con ID "${id}" eliminado.`,
    };
  }
}

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Pirate } from '../../pirates/schemas/pirate.schema';
import { BountyStatus } from '../../common/enums/bounty-status.enum';

export type BountyDocument = HydratedDocument<Bounty>;

@Schema({ timestamps: true })
export class Bounty {
  @Prop({ type: Number, required: true, min: 0 })
  cantidadBellys: number;

  @Prop({
    type: String,
    enum: BountyStatus,
    default: BountyStatus.WANTED,
  })
  estado: BountyStatus;

  // 🔗 Relación: referencia al ObjectId del pirata
  @Prop({ type: Types.ObjectId, ref: Pirate.name, required: true })
  pirata: Types.ObjectId;
}

export const BountySchema = SchemaFactory.createForClass(Bounty);

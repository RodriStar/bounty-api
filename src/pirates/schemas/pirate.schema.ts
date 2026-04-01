import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PirateDocument = HydratedDocument<Pirate>;

@Schema({ timestamps: true })
export class Pirate {
  @Prop({ type: String, required: true, unique: true, trim: true })
  nombre: string;

  @Prop({ type: String, required: true, trim: true })
  tripulacion: string;

  @Prop({ type: Boolean, default: false })
  tieneFrutaDelDiablo: boolean;
}

export const PirateSchema = SchemaFactory.createForClass(Pirate);

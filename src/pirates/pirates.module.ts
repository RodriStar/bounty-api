import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Pirate, PirateSchema } from './schemas/pirate.schema';
import { PiratesService } from './pirates.service';
import { PiratesController } from './pirates.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Pirate.name, schema: PirateSchema }]),
  ],
  controllers: [PiratesController],
  providers: [PiratesService],
  // Exportamos el modelo para que BountiesModule pueda referenciarlo en populate()
  exports: [MongooseModule],
})
export class PiratesModule {}

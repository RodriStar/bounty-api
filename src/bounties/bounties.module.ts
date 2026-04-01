import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Bounty, BountySchema } from './schemas/bounty.schema';
import { BountiesService } from './bounties.service';
import { BountiesController } from './bounties.controller';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Bounty.name, schema: BountySchema }]),
  ],
  controllers: [BountiesController],
  providers: [BountiesService],
})
export class BountiesModule {}

import { Module } from '@nestjs/common';
import { AdsPositionService } from './ads_position.service';
import { AdsPositionController } from './ads_position.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdsPositionEntity } from './entities/ads_position.entity';

@Module({
  imports:[TypeOrmModule.forFeature([AdsPositionEntity])],
  controllers: [AdsPositionController],
  providers: [AdsPositionService],
})
export class AdsPositionModule {}

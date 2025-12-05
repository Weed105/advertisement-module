import { Module } from '@nestjs/common';
import { AdsPositionService } from './adsPosition.service';
import { AdsPositionController } from './adsPosition.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdsPositionEntity } from './entities/adsPosition.entity';

@Module({
  imports:[TypeOrmModule.forFeature([AdsPositionEntity])],
  controllers: [AdsPositionController],
  providers: [AdsPositionService],
})
export class AdsPositionModule {}

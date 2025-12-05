import { Module } from '@nestjs/common';
import { AdsServiceService } from './adsService.service';
import { AdsServiceController } from './adsService.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdsServiceEntity } from './entities/adsService.entity';

@Module({
  imports:[TypeOrmModule.forFeature([AdsServiceEntity])],
  controllers: [AdsServiceController],
  providers: [AdsServiceService],
})
export class AdsServiceModule {}

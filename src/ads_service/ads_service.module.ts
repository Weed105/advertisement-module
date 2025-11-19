import { Module } from '@nestjs/common';
import { AdsServiceService } from './ads_service.service';
import { AdsServiceController } from './ads_service.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdsServiceEntity } from './entities/ads_service.entity';

@Module({
  imports:[TypeOrmModule.forFeature([AdsServiceEntity])],
  controllers: [AdsServiceController],
  providers: [AdsServiceService],
})
export class AdsServiceModule {}

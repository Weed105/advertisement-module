import { Module } from '@nestjs/common';
import { DisplayConditionsService } from './displayConditions.service';
import { DisplayConditionsController } from './displayConditions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DisplayConditionsEntity } from './entities/displayConditions.entity';

@Module({
  imports:[TypeOrmModule.forFeature([DisplayConditionsEntity])],
  controllers: [DisplayConditionsController],
  providers: [DisplayConditionsService],
})
export class DisplayConditionsModule {}

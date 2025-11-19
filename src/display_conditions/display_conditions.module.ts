import { Module } from '@nestjs/common';
import { DisplayConditionsService } from './display_conditions.service';
import { DisplayConditionsController } from './display_conditions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DisplayConditionsEntity } from './entities/display_conditions.entity';

@Module({
  imports:[TypeOrmModule.forFeature([DisplayConditionsEntity])],
  controllers: [DisplayConditionsController],
  providers: [DisplayConditionsService],
})
export class DisplayConditionsModule {}

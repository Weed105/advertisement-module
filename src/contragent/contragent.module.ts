import { Module } from '@nestjs/common';
import { ContragentService } from './contragent.service';
import { ContragentController } from './contragent.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContragentEntity } from './entities/contragent.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ContragentEntity])],
  controllers: [ContragentController],
  providers: [ContragentService],
  exports: [TypeOrmModule]
})
export class ContragentModule {}

import { Module } from '@nestjs/common';
import { ScreenService } from './screen.service';
import { ScreenController } from './screen.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScreenEntity } from './entities/screen.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ScreenEntity])],
  controllers: [ScreenController],
  providers: [ScreenService],
})
export class ScreenModule {}

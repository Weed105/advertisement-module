import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { getTypeOrmConfig } from './config/typeorm.config';
import { UserModule } from './user/user.module';
import { AdvertisementModule } from './advertisement/advertisement.module';
import { DisplayConditionsModule } from './display_conditions/display_conditions.module';
import { ContragentModule } from './contragent/contragent.module';
import { ServiceModule } from './service/service.module';
import { AdsServiceModule } from './ads_service/ads_service.module';
import { ScreenModule } from './screen/screen.module';
import { PositionModule } from './position/position.module';
import { AdsPositionModule } from './ads_position/ads_position.module';
import { MetricsModule } from './metrics/metrics.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getTypeOrmConfig,
      inject: [ConfigService],
    }),
    UserModule,
    AdvertisementModule,
    DisplayConditionsModule,
    ContragentModule,
    ServiceModule,
    AdsServiceModule,
    ScreenModule,
    PositionModule,
    AdsPositionModule,
    MetricsModule,
    AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

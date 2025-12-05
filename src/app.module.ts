import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { AdvertisementModule } from './advertisement/advertisement.module';
import { DisplayConditionsModule } from './displayConditions/displayConditions.module';
import { ContragentModule } from './contragent/contragent.module';
import { ServiceModule } from './service/service.module';
import { AdsServiceModule } from './adsService/adsService.module';
import { ScreenModule } from './screen/screen.module';
import { PositionModule } from './position/position.module';
import { AdsPositionModule } from './adsPosition/adsPosition.module';
import { MetricsModule } from './metrics/metrics.module';
import { AuthModule } from './auth/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './common/guards/auth.guard';
import { DatabaseModule } from './datasource/database.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    DatabaseModule,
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

    providers: [
      {
        provide: APP_GUARD,
        useClass: JwtAuthGuard
      }
    ],
    
})
export class AppModule { }

import { Global, Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from '@nestjs/typeorm';

@Global()
@Module({
    imports: [TypeOrmModule.forRootAsync({
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: async (configService: ConfigService) => ({
            type: "postgres",
            host: configService.getOrThrow<string>("POSTGRES_HOST"),
            port: configService.getOrThrow<number>("POSTGRES_PORT"),
            username: configService.getOrThrow<string>("POSTGRES_USER"),
            password: configService.getOrThrow<string>("POSTGRES_PASSWORD"),
            database: configService.getOrThrow<string>("POSTGRES_DATABASE"),
            autoLoadEntities: true,
            synchronize: true,
        })
    })]
})

export class DatabaseModule { }
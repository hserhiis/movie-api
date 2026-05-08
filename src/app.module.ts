import { Module } from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MovieModule } from './movie/movie.module';
import {getTypeOrmConfig} from "./configs/database.config";
import { ReviewsModule } from './reviews/reviews.module';
import { ActorModule } from './actor/actor.module';

@Module({
  imports: [
      ConfigModule.forRoot({ isGlobal: true }),
      TypeOrmModule.forRootAsync({
        imports: [ConfigModule],
        useFactory: getTypeOrmConfig,
        inject: [ConfigService],
  }), UserModule, MovieModule, ReviewsModule, ActorModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

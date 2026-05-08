import { Module } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import {TypeOrmModule} from "@nestjs/typeorm";
import {ReviewEntity} from "./entities/review.entity";
import {MovieService} from "../movie/movie.service";
import {MovieEntity} from "../movie/entities/movie.entity";
import {ActorEntity} from "../actor/entities/actors.entity";
import {MoviePosterEntity} from "../movie/entities/poster.entity";

@Module({
  imports: [TypeOrmModule.forFeature([ReviewEntity, MovieEntity, MoviePosterEntity, ActorEntity])],
  controllers: [ReviewsController],
  providers: [ReviewsService, MovieService],
})
export class ReviewsModule {}

import { Injectable } from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {ReviewEntity} from "./entities/review.entity";
import {Repository} from "typeorm";
import {MovieService} from "../movie/movie.service";
import {CreateReviewDto} from "./dto/create-review.dto";

@Injectable()
export class ReviewsService {
    constructor(
        @InjectRepository(ReviewEntity)
        private readonly reviewRepository: Repository<ReviewEntity>,
        private readonly movieService: MovieService
) {}

    async create(dto: CreateReviewDto): Promise<ReviewEntity> {
        const { text, rating, movieId } = dto;

        const movie = await this.movieService.findOne(movieId);

        const review = this.reviewRepository.create({
            text, rating, movie
        })

        return await this.reviewRepository.save(review);
    }
}

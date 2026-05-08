import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from "./dto/create-review.dto";
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    create(dto: CreateReviewDto): Promise<import("./entities/review.entity").ReviewEntity>;
}

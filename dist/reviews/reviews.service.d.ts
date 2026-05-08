import { ReviewEntity } from "./entities/review.entity";
import { Repository } from "typeorm";
import { MovieService } from "../movie/movie.service";
import { CreateReviewDto } from "./dto/create-review.dto";
export declare class ReviewsService {
    private readonly reviewRepository;
    private readonly movieService;
    constructor(reviewRepository: Repository<ReviewEntity>, movieService: MovieService);
    create(dto: CreateReviewDto): Promise<ReviewEntity>;
}

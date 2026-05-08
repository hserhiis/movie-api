import { MovieEntity } from "../../movie/entities/movie.entity";
export declare class ReviewEntity {
    id: string;
    text: string;
    rating: number;
    movieId: string;
    movie: MovieEntity;
    createdAt: Date;
    updatedAt: Date;
}

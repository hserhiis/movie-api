import { ReviewEntity } from "../../reviews/entities/review.entity";
import { ActorEntity } from "../../actor/entities/actors.entity";
import { MoviePosterEntity } from "./poster.entity";
export declare enum Genre {
    DRAMA = "drama",
    HORROR = "horror",
    COMEDY = "comedy"
}
export declare class MovieEntity {
    id: string;
    title: string;
    genre: Genre;
    description: string;
    releaseYear: number;
    rating: number;
    posterId: string | null;
    poster: MoviePosterEntity | null;
    reviews: ReviewEntity[];
    actors: ActorEntity[];
    isPublic: boolean;
    createdAt: Date;
    updatedAt: Date;
}

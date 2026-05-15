import { Genre } from "../entities/movie.entity";
import { MoviePosterResponseDto } from './movie-poster-response.dto';
import { MovieActorsResponseDto } from "./movie-actors-response.dto";
export declare class MovieResponseDto {
    id: string;
    title: string;
    genre: Genre;
    description: string;
    releaseYear: number;
    rating: number;
    poster: MoviePosterResponseDto | null;
    actors: MovieActorsResponseDto[] | null;
    createdAt: string;
}

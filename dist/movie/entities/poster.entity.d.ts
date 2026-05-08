import { MovieEntity } from "./movie.entity";
export declare class MoviePosterEntity {
    id: string;
    url: string | null;
    movie: MovieEntity;
    createdAt: Date;
}

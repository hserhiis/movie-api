import { MovieEntity } from "../../movie/entities/movie.entity";
export declare class ActorEntity {
    id: string;
    name: string;
    movies: MovieEntity[];
    createdAt: Date;
    updatedAt: Date;
}

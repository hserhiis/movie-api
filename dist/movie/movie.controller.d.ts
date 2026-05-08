import { MovieService } from './movie.service';
import type { Request } from 'express';
import { MovieEntity } from "./entities/movie.entity";
import { CreateMovieDto } from "./dto/create-movie.dto";
import { UpdateMovieDto } from "./dto/update-movie.dto";
import { GetMoviesQueryDto } from "./dto/get-movies-query.dto";
export declare class MovieController {
    private readonly movieService;
    constructor(movieService: MovieService);
    findAll(query: GetMoviesQueryDto): Promise<MovieEntity[]>;
    findOne(id: string): Promise<MovieEntity>;
    create(dto: CreateMovieDto): Promise<MovieEntity>;
    update(id: string, dto: UpdateMovieDto): Promise<MovieEntity>;
    remove(id: string): Promise<string>;
    getHeaders(headers: any): any;
    getUserAgent(userAgent: string): {
        userAgent: string;
    };
    getRequest(req: Request): {
        method: string;
        url: string;
        headers: import("http").IncomingHttpHeaders;
        query: import("qs").ParsedQs;
        params: import("express-serve-static-core").ParamsDictionary;
    };
}

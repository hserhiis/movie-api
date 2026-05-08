import { MovieEntity } from "./entities/movie.entity";
import { FindOptionsWhere, Repository } from "typeorm";
import { CreateMovieDto } from "./dto/create-movie.dto";
import { UpdateMovieDto } from "./dto/update-movie.dto";
import { ActorEntity } from "../actor/entities/actors.entity";
import { MoviePosterEntity } from "./entities/poster.entity";
export declare class MovieService {
    private readonly moviesRepository;
    private readonly actorRepository;
    private readonly moviePosterEntity;
    constructor(moviesRepository: Repository<MovieEntity>, actorRepository: Repository<ActorEntity>, moviePosterEntity: Repository<MoviePosterEntity>);
    findAll(where?: FindOptionsWhere<MovieEntity>): Promise<MovieEntity[]>;
    create(dto: CreateMovieDto): Promise<MovieEntity>;
    findOne(id: string): Promise<MovieEntity>;
    update(id: string, dto: UpdateMovieDto): Promise<MovieEntity>;
    delete(id: string): Promise<string>;
}

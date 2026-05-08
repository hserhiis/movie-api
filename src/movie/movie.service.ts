import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {MovieEntity} from "./entities/movie.entity";
import {FindOptionsWhere, In, Repository} from "typeorm";
import {CreateMovieDto} from "./dto/create-movie.dto";
import {UpdateMovieDto} from "./dto/update-movie.dto";
import {ActorService} from "../actor/actor.service";
import {ActorEntity} from "../actor/entities/actors.entity";
import {MoviePosterEntity} from "./entities/poster.entity";

@Injectable()
export class MovieService {
    constructor(
        @InjectRepository(MovieEntity)
        private readonly moviesRepository: Repository<MovieEntity>,
        @InjectRepository(ActorEntity)
        private readonly actorRepository: Repository<ActorEntity>,
        @InjectRepository(MoviePosterEntity)
        private readonly moviePosterEntity: Repository<MoviePosterEntity>
    ) {}

    async findAll(where?:  FindOptionsWhere<MovieEntity>): Promise<MovieEntity[]> {
        return await this.moviesRepository.find({
            where: where,
            order: {
                releaseYear: "desc"
            }
        });
    }

    async create(dto: CreateMovieDto): Promise<MovieEntity> {
        const {title, description, imageUrl, releaseYear, actorIds} = dto

        const actors = await this.actorRepository.find({
            where: {
                id: In(actorIds)
            }
        })

        if(!actors.length) {
            throw new NotFoundException("No actors found.");
        }

        let poster: MoviePosterEntity | null = null

        if(imageUrl) {
            poster = this.moviePosterEntity.create({
                url: imageUrl,
            })

            await this.moviePosterEntity.save(poster)
        }

        const movie = this.moviesRepository.create({
            title,
            releaseYear,
            description,
            poster,
            actors,
        });

        return await this.moviesRepository.save(movie);
    }

    async findOne(id: string): Promise<MovieEntity> {
        const movie = await this.moviesRepository.findOne({
            where: {
                id: id
            },
            relations: ['actors', 'posters'],
        })

        if (!movie) {
            throw new NotFoundException(`Movie with id ${id} not found`);
        }

        return movie;
    }

    async update(id: string, dto: UpdateMovieDto): Promise<MovieEntity> {
        const movie = await this.findOne(id);

        if (!movie) {
            throw new NotFoundException(`Movie with id ${id} not found`);
        }

        Object.assign(movie, dto);

        await this.moviesRepository.save(movie);

        return movie
    }

    async delete(id: string): Promise<string> {
        const movie = await this.findOne(id);
        await this.moviesRepository.remove(movie);

        return movie.id
    }
}

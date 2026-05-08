"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovieService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const movie_entity_1 = require("./entities/movie.entity");
const typeorm_2 = require("typeorm");
const actors_entity_1 = require("../actor/entities/actors.entity");
const poster_entity_1 = require("./entities/poster.entity");
let MovieService = class MovieService {
    moviesRepository;
    actorRepository;
    moviePosterEntity;
    constructor(moviesRepository, actorRepository, moviePosterEntity) {
        this.moviesRepository = moviesRepository;
        this.actorRepository = actorRepository;
        this.moviePosterEntity = moviePosterEntity;
    }
    async findAll(where) {
        return await this.moviesRepository.find({
            where: where,
            order: {
                releaseYear: "desc"
            }
        });
    }
    async create(dto) {
        const { title, description, imageUrl, releaseYear, actorIds } = dto;
        const actors = await this.actorRepository.find({
            where: {
                id: (0, typeorm_2.In)(actorIds)
            }
        });
        if (!actors.length) {
            throw new common_1.NotFoundException("No actors found.");
        }
        let poster = null;
        if (imageUrl) {
            poster = this.moviePosterEntity.create({
                url: imageUrl,
            });
            await this.moviePosterEntity.save(poster);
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
    async findOne(id) {
        const movie = await this.moviesRepository.findOne({
            where: {
                id: id
            },
            relations: ['actors', 'posters'],
        });
        if (!movie) {
            throw new common_1.NotFoundException(`Movie with id ${id} not found`);
        }
        return movie;
    }
    async update(id, dto) {
        const movie = await this.findOne(id);
        if (!movie) {
            throw new common_1.NotFoundException(`Movie with id ${id} not found`);
        }
        Object.assign(movie, dto);
        await this.moviesRepository.save(movie);
        return movie;
    }
    async delete(id) {
        const movie = await this.findOne(id);
        await this.moviesRepository.remove(movie);
        return movie.id;
    }
};
exports.MovieService = MovieService;
exports.MovieService = MovieService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(movie_entity_1.MovieEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(actors_entity_1.ActorEntity)),
    __param(2, (0, typeorm_1.InjectRepository)(poster_entity_1.MoviePosterEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], MovieService);
//# sourceMappingURL=movie.service.js.map
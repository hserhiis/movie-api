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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovieResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const movie_entity_1 = require("../entities/movie.entity");
const movie_poster_response_dto_1 = require("./movie-poster-response.dto");
const movie_actors_response_dto_1 = require("./movie-actors-response.dto");
class MovieResponseDto {
    id;
    title;
    genre;
    description;
    releaseYear;
    rating;
    poster;
    actors;
    createdAt;
}
exports.MovieResponseDto = MovieResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '23fd233b-80c4-4945-adb0-aaee6c6fc5c6' }),
    __metadata("design:type", String)
], MovieResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Gangs of New York' }),
    __metadata("design:type", String)
], MovieResponseDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: movie_entity_1.Genre, example: movie_entity_1.Genre.DRAMA }),
    __metadata("design:type", String)
], MovieResponseDto.prototype, "genre", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'As NewYork\'s Golden Age is winding down, Di Caprio and his willing to avenge for his father to achieve lasting success.' }),
    __metadata("design:type", String)
], MovieResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2003 }),
    __metadata("design:type", Number)
], MovieResponseDto.prototype, "releaseYear", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 8.9 }),
    __metadata("design:type", Number)
], MovieResponseDto.prototype, "rating", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: movie_poster_response_dto_1.MoviePosterResponseDto, nullable: true }),
    __metadata("design:type", Object)
], MovieResponseDto.prototype, "poster", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [movie_actors_response_dto_1.MovieActorsResponseDto], nullable: true }),
    __metadata("design:type", Object)
], MovieResponseDto.prototype, "actors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-05-15T12:00:00.000Z' }),
    __metadata("design:type", String)
], MovieResponseDto.prototype, "createdAt", void 0);
//# sourceMappingURL=movie-response.dto.js.map
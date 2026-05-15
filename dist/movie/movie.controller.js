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
exports.MovieController = void 0;
const common_1 = require("@nestjs/common");
const movie_service_1 = require("./movie.service");
const create_movie_dto_1 = require("./dto/create-movie.dto");
const update_movie_dto_1 = require("./dto/update-movie.dto");
const get_movies_query_dto_1 = require("./dto/get-movies-query.dto");
const swagger_1 = require("@nestjs/swagger");
const response_dto_1 = require("../common/dto/response.dto");
const movie_response_dto_1 = require("./dto/movie-response.dto");
let MovieController = class MovieController {
    movieService;
    constructor(movieService) {
        this.movieService = movieService;
    }
    findAll(query) {
        return this.movieService.findAll(query);
    }
    findOne(id) {
        return this.movieService.findOne(id);
    }
    async create(dto) {
        return await this.movieService.create(dto);
    }
    update(id, dto) {
        return this.movieService.update(id, dto);
    }
    async remove(id) {
        await this.movieService.delete(id);
        return JSON.stringify({ message: 'Movie deleted successfully.' });
    }
    getHeaders(headers) {
        return headers;
    }
    getUserAgent(userAgent) {
        return { userAgent };
    }
    getRequest(req) {
        return {
            method: req.method.toUpperCase(),
            url: req.url,
            headers: req.headers,
            query: req.query,
            params: req.params,
        };
    }
};
exports.MovieController = MovieController;
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Get all movies',
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Get all movies',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(response_dto_1.ResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: {
                                $ref: (0, swagger_1.getSchemaPath)(movie_response_dto_1.MovieResponseDto),
                            }
                        }
                    }
                }
            ]
        }
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'No movie found with this id',
        example: {
            status: common_1.HttpStatus.NOT_FOUND,
            message: 'Movies not found',
            timestamp: new Date().toISOString(),
            path: '/movie'
        }
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
        example: {
            status: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Internal Server Error',
        }
    }),
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_movies_query_dto_1.GetMoviesQueryDto]),
    __metadata("design:returntype", Promise)
], MovieController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Get movie by id',
    }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Movie id', type: 'string' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Movie is found',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(response_dto_1.ResponseDto) },
                {
                    properties: {
                        data: {
                            $ref: (0, swagger_1.getSchemaPath)(movie_response_dto_1.MovieResponseDto),
                        }
                    }
                }
            ]
        }
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'No movie found with this id',
        example: {
            status: common_1.HttpStatus.NOT_FOUND,
            message: 'Movie with id dfe3994a-52bc-4401-b9fe-68ec14f0e885 not found',
            timestamp: new Date().toISOString(),
            path: '/movie/dfe3994a-52bc-4401-b9fe-68ec14f0e885'
        }
    }),
    (0, swagger_1.ApiInternalServerErrorResponse)({
        description: 'Internal Server Error',
        example: {
            status: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Internal Server Error',
        }
    }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MovieController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Create movie',
    }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_movie_dto_1.CreateMovieDto]),
    __metadata("design:returntype", Promise)
], MovieController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Update movie by id',
    }),
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_movie_dto_1.UpdateMovieDto]),
    __metadata("design:returntype", Promise)
], MovieController.prototype, "update", null);
__decorate([
    (0, swagger_1.ApiOperation)({
        summary: 'Delete movie by id',
    }),
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiHeader)({ name: 'X-Auth-Token', description: 'Authorization token', required: true }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MovieController.prototype, "remove", null);
__decorate([
    (0, common_1.Get)('headers'),
    __param(0, (0, common_1.Headers)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MovieController.prototype, "getHeaders", null);
__decorate([
    (0, common_1.Get)('user-agent'),
    __param(0, (0, common_1.Headers)('user-agent')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MovieController.prototype, "getUserAgent", null);
__decorate([
    (0, common_1.Get)('request'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], MovieController.prototype, "getRequest", null);
exports.MovieController = MovieController = __decorate([
    (0, swagger_1.ApiTags)('Movie'),
    (0, swagger_1.ApiExtraModels)(response_dto_1.ResponseDto, movie_response_dto_1.MovieResponseDto),
    (0, common_1.Controller)('movie'),
    __metadata("design:paramtypes", [movie_service_1.MovieService])
], MovieController);
//# sourceMappingURL=movie.controller.js.map
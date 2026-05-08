"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetMoviesQueryDto = void 0;
const create_movie_dto_1 = require("./create-movie.dto");
const mapped_types_1 = require("@nestjs/mapped-types");
class GetMoviesQueryDto extends (0, mapped_types_1.PartialType)(create_movie_dto_1.CreateMovieDto) {
}
exports.GetMoviesQueryDto = GetMoviesQueryDto;
//# sourceMappingURL=get-movies-query.dto.js.map
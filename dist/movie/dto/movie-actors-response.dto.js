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
exports.MovieActorsResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class MovieActorsResponseDto {
    id;
    name;
    createdAt;
}
exports.MovieActorsResponseDto = MovieActorsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '87e2d48b-368e-4688-930d-650d1f5cee73' }),
    __metadata("design:type", String)
], MovieActorsResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Di Caprio' }),
    __metadata("design:type", String)
], MovieActorsResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-05-10' }),
    __metadata("design:type", String)
], MovieActorsResponseDto.prototype, "createdAt", void 0);
//# sourceMappingURL=movie-actors-response.dto.js.map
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
exports.MovieEntity = exports.Genre = void 0;
const typeorm_1 = require("typeorm");
const review_entity_1 = require("../../reviews/entities/review.entity");
const actors_entity_1 = require("../../actor/entities/actors.entity");
const poster_entity_1 = require("./poster.entity");
var Genre;
(function (Genre) {
    Genre["DRAMA"] = "drama";
    Genre["HORROR"] = "horror";
    Genre["COMEDY"] = "comedy";
})(Genre || (exports.Genre = Genre = {}));
let MovieEntity = class MovieEntity {
    id;
    title;
    genre;
    description;
    releaseYear;
    rating;
    posterId;
    poster;
    reviews;
    actors;
    isPublic;
    createdAt;
    updatedAt;
};
exports.MovieEntity = MovieEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], MovieEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        length: 255,
    }),
    __metadata("design:type", String)
], MovieEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: Genre,
        default: Genre.DRAMA
    }),
    __metadata("design:type", String)
], MovieEntity.prototype, "genre", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'text',
        nullable: true,
    }),
    __metadata("design:type", String)
], MovieEntity.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: "release_year",
        type: 'int',
        unsigned: true,
    }),
    __metadata("design:type", Number)
], MovieEntity.prototype, "releaseYear", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'decimal',
        precision: 3,
        scale: 1,
        default: 0.0,
    }),
    __metadata("design:type", Number)
], MovieEntity.prototype, "rating", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'poster_id',
        type: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], MovieEntity.prototype, "posterId", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => poster_entity_1.MoviePosterEntity, (poster) => poster.movie, {
        onDelete: 'CASCADE',
        nullable: true
    }),
    (0, typeorm_1.JoinColumn)({
        name: 'poster_id',
    }),
    __metadata("design:type", Object)
], MovieEntity.prototype, "poster", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => review_entity_1.ReviewEntity, review => review.movie),
    __metadata("design:type", Array)
], MovieEntity.prototype, "reviews", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => actors_entity_1.ActorEntity, actor => actor.movies),
    (0, typeorm_1.JoinTable)({
        name: 'movie_actors',
        joinColumn: {
            name: 'movie_id',
            referencedColumnName: 'id'
        },
        inverseJoinColumn: {
            name: 'actor_id',
            referencedColumnName: 'id',
        }
    }),
    __metadata("design:type", Array)
], MovieEntity.prototype, "actors", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: "is_public",
        type: 'boolean',
        default: false
    }),
    __metadata("design:type", Boolean)
], MovieEntity.prototype, "isPublic", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({
        name: "created_at",
        type: 'date',
    }),
    __metadata("design:type", Date)
], MovieEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({
        name: 'updated_at',
        type: 'date',
    }),
    __metadata("design:type", Date)
], MovieEntity.prototype, "updatedAt", void 0);
exports.MovieEntity = MovieEntity = __decorate([
    (0, typeorm_1.Entity)({ name: 'movies' })
], MovieEntity);
//# sourceMappingURL=movie.entity.js.map
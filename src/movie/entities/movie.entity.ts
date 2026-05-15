import {
    Column,
    CreateDateColumn,
    Entity,
    Generated, JoinColumn, JoinTable, ManyToMany, OneToMany, OneToOne,
    PrimaryColumn,
    PrimaryGeneratedColumn,
    UpdateDateColumn
} from "typeorm";
import {ReviewEntity} from "../../reviews/entities/review.entity";
import {ActorEntity} from "../../actor/entities/actors.entity";
import {MoviePosterEntity} from "./poster.entity";
import {IsOptional} from "class-validator";
import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";

export enum Genre {
    DRAMA = "drama",
    HORROR = "horror",
    COMEDY = "comedy",
}

@Entity({name: 'movies'})
export class MovieEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({
        type: 'varchar',
        length: 255,
    })
    title: string

    @Column({
        type: 'enum',
        enum: Genre,
        default: Genre.DRAMA
    })
    genre: Genre

    @Column({
        type: 'text',
        nullable: true,
    })
    description: string

    @Column({
        name: "release_year",
        type: 'int',
        unsigned: true,
    })
    releaseYear: number

    @Column({
        type: 'decimal',
        precision: 3,
        scale: 1,
        default: 0.0,
    })
    rating: number

    @Column({
        name: 'poster_id',
        type: 'uuid',
        nullable: true,
    })
    posterId: string | null

    @OneToOne(() => MoviePosterEntity, (poster) => poster.movie, {
        onDelete: 'CASCADE',
        nullable: true
    })
    @JoinColumn({
        name: 'poster_id',
    })
    poster: MoviePosterEntity | null

    @OneToMany(() => ReviewEntity, review => review.movie)
    reviews: ReviewEntity[]

    @ManyToMany(() => ActorEntity, actor => actor.movies)
    @JoinTable({
        name: 'movie_actors',
        joinColumn: {
            name: 'movie_id',
            referencedColumnName: 'id'
        },
        inverseJoinColumn: {
            name: 'actor_id',
            referencedColumnName: 'id',
        }
    })
    actors: ActorEntity[]

    @Column({
        name: "is_public",
        type: 'boolean',
        default: false
    })
    isPublic: boolean

    @CreateDateColumn({
        name: "created_at",
        type: 'date',
    })
    createdAt: Date

    @UpdateDateColumn({
        name: 'updated_at',
        type: 'date',
    })
    updatedAt: Date
}
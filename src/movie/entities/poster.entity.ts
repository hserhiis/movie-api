import {
    Column,
    CreateDateColumn,
    Entity,
    Generated, JoinTable, ManyToMany, OneToMany, OneToOne,
    PrimaryColumn,
    PrimaryGeneratedColumn,
    UpdateDateColumn
} from "typeorm";
import {ReviewEntity} from "../../reviews/entities/review.entity";
import {ActorEntity} from "../../actor/entities/actors.entity";
import {MovieEntity} from "./movie.entity";
import {IsNotEmpty, IsUrl} from "class-validator";


@Entity({name: 'movie_poster'})
export class MoviePosterEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @IsUrl()
    @Column({
        type: 'varchar',
        length: 255,
        nullable: true,
    })
    url: string | null;

    @OneToOne(() => MovieEntity, (movie) => movie.poster)
    movie: MovieEntity

    @CreateDateColumn({
        name: "created_at",
        type: 'date',
    })
    createdAt: Date
}
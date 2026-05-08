import {
    Column,
    CreateDateColumn,
    Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn
} from "typeorm";
import {MovieEntity} from "../../movie/entities/movie.entity";


@Entity({name: 'actors'})
export class ActorEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column({
        type: 'varchar',
    })
    name: string

    @ManyToMany(() => MovieEntity, movie => movie.actors)
    movies: MovieEntity[]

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
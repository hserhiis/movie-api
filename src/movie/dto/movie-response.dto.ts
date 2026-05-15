import {ApiProperty} from "@nestjs/swagger";
import {Genre} from "../entities/movie.entity";
import {MoviePosterResponseDto} from './movie-poster-response.dto'
import {MovieActorsResponseDto} from "./movie-actors-response.dto";

export class MovieResponseDto {
    @ApiProperty({ example: '23fd233b-80c4-4945-adb0-aaee6c6fc5c6' })
    id: string;

    @ApiProperty({ example: 'Gangs of New York' })
    title: string;

    @ApiProperty({ enum: Genre, example: Genre.DRAMA })
    genre: Genre;

    @ApiProperty({ example: 'As NewYork\'s Golden Age is winding down, Di Caprio and his willing to avenge for his father to achieve lasting success.' })
    description: string

    @ApiProperty({ example: 2003 })
    releaseYear: number;

    @ApiProperty({ example: 8.9 })
    rating: number

    @ApiProperty({ type: MoviePosterResponseDto, nullable: true })
    poster: MoviePosterResponseDto | null;

    @ApiProperty({ type: [MovieActorsResponseDto], nullable: true })
    actors: MovieActorsResponseDto[] | null;

    @ApiProperty({ example: '2026-05-15T12:00:00.000Z' })
    createdAt: string;
}
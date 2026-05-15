import { type HttpStatus } from "@nestjs/common";
import {MovieEntity} from "../../movie/entities/movie.entity";
import {IsArray, IsInt, IsNotEmpty} from "class-validator";
import {MovieResponseDto} from "../../movie/dto/movie-response.dto";
import {ApiProperty} from "@nestjs/swagger";

export class ResponseDto {
    @ApiProperty({ example: 200 })
    @IsInt()
    @IsNotEmpty()
    status: HttpStatus

    @IsArray()
    data: any
}
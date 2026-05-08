import {PartialType} from "@nestjs/mapped-types";
import {CreateMovieDto} from "./create-movie.dto";
import {IsBoolean, IsOptional} from "class-validator";

export class UpdateMovieDto extends PartialType(CreateMovieDto) {
    @IsOptional()
    @IsBoolean()
    isPublic: boolean;
}
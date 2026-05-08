import {IsArray, IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID, Length, Max, Min} from "class-validator";
import {Column} from "typeorm";

export class CreateMovieDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    @IsString()
    @Length(30, 1000)
    description: string

    @IsOptional()
    @IsUrl()
    imageUrl: string

    @IsNotEmpty()
    @IsInt()
    @Min(1888)
    @Max(new Date().getFullYear())
    releaseYear: number;

    @IsArray()
    @IsUUID('4', {each: true})
    actorIds: string[];
}
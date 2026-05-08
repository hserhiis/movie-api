import {IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Max, Min} from "class-validator";

export class CreateReviewDto {

    @IsOptional()
    @IsString()
    text: string

    @IsNumber()
    @Min(0)
    @Max(10)
    rating: number

    @IsUUID('4')
    movieId: string
}
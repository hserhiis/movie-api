import {IsArray, IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, IsUUID, Length, Max, Min} from "class-validator";
import {Column} from "typeorm";
import {ApiProperty, ApiPropertyOptional} from "@nestjs/swagger";

export class CreateMovieDto {
    @ApiProperty({
        description: 'Movie title',
        example: 'Bands of new york',
        type: String
    })
    @IsNotEmpty()
    @IsString()
    title: string;

    @ApiProperty({
        description: 'Movie description',
        example: 'As NewYork\'s Golden Age is winding down, Di Caprio and his willing to avenge for his father to achieve lasting success.',
        type: String
    })
    @IsNotEmpty()
    @IsString()
    @Length(30, 1000)
    description: string

    @ApiPropertyOptional({
        description: 'Movie poster url',
        example: 'https://storage.movie.com/poster/123456.jpg',
        type: String
    })
    @IsOptional()
    @IsUrl()
    imageUrl: string

    @ApiProperty({
        description: 'Movie release year',
        example: '2003',
        type: Number
    })
    @IsNotEmpty()
    @IsInt()
    @Min(1888)
    @Max(new Date().getFullYear())
    releaseYear: number;

    @ApiProperty({
        description: 'Actor ids',
        example: ['e710d79f-d934-40c2-a6e1-623827aa3515', '87e2d48b-368e-4688-930d-650d1f5cee73'],
        type: [String]
    })
    @IsArray()
    @IsUUID('4', {each: true})
    actorIds: string[];
}
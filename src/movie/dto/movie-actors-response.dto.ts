import {ApiProperty} from "@nestjs/swagger";

export class MovieActorsResponseDto {
    @ApiProperty({ example: '87e2d48b-368e-4688-930d-650d1f5cee73' })
    id: string;

    @ApiProperty({ example: 'Di Caprio' })
    name: string

    @ApiProperty({example: '2026-05-10'})
    createdAt: string;
}
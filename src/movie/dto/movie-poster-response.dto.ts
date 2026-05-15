import {ApiProperty} from "@nestjs/swagger";

export class MoviePosterResponseDto {
    @ApiProperty({ example: '251daeee-9f19-4345-8106-64580d696e94' })
    id: string;

    @ApiProperty({ example: 'https://example.com/poster.jpg' })
    url: string;
}
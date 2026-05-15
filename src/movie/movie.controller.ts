import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Headers,
  Req,
  Res,
  HttpException,
  Param,
  Put,
  Delete,
  HttpStatus, UseFilters
} from '@nestjs/common';
import { MovieService } from './movie.service';
import type {Request, Response} from 'express';
import {MovieEntity} from "./entities/movie.entity";
import {CreateMovieDto} from "./dto/create-movie.dto";
import {UpdateMovieDto} from "./dto/update-movie.dto";
import {GetMoviesQueryDto} from "./dto/get-movies-query.dto";
import {
  ApiBody, ApiExtraModels,
  ApiHeader, ApiInternalServerErrorResponse, ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags, getSchemaPath
} from "@nestjs/swagger";
import {ResponseDto} from "../common/dto/response.dto";
import {MovieResponseDto} from "./dto/movie-response.dto";


@ApiTags('Movie')
@ApiExtraModels(ResponseDto, MovieResponseDto)
@Controller('movie')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @ApiOperation({
    summary: 'Get all movies',
  })
  @ApiOkResponse({
    description: 'Get all movies',
    schema: {
      allOf: [
        {$ref: getSchemaPath(ResponseDto)},
        {
          properties: {
            data: {
              type: 'array',
              items: {
                $ref: getSchemaPath(MovieResponseDto),
              }
            }
          }
        }
      ]
    }
  })
  @ApiNotFoundResponse({
    description: 'No movie found with this id',
    example: {
      status: HttpStatus.NOT_FOUND,
      message: 'Movies not found',
      timestamp: new Date().toISOString(),
      path: '/movie'
    }
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
    example: {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal Server Error',
    }
  })
  @Get()
  findAll(@Query() query: GetMoviesQueryDto): Promise<MovieEntity[]> {
    return this.movieService.findAll(query);
  }

  @ApiOperation({
    summary: 'Get movie by id',
  })
  @ApiParam({name: 'id', description: 'Movie id', type: 'string'})
  @ApiOkResponse({
    description: 'Movie is found',
    schema: {
      allOf: [
        {$ref: getSchemaPath(ResponseDto)},
        {
          properties: {
            data: {
              $ref: getSchemaPath(MovieResponseDto),
            }
          }
        }
      ]
    }
  },)
  @ApiNotFoundResponse({
    description: 'No movie found with this id',
    example: {
      status: HttpStatus.NOT_FOUND,
      message: 'Movie with id dfe3994a-52bc-4401-b9fe-68ec14f0e885 not found',
      timestamp: new Date().toISOString(),
      path: '/movie/dfe3994a-52bc-4401-b9fe-68ec14f0e885'
    }
  })
  @ApiInternalServerErrorResponse({
    description: 'Internal Server Error',
    example: {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal Server Error',
    }
  })
  @Get(':id')
  findOne(@Param('id') id: string): Promise<MovieEntity> {
    return this.movieService.findOne(id)
  }

  @ApiOperation({
    summary: 'Create movie',
  })
  @Post()
  async create(@Body() dto: CreateMovieDto): Promise<MovieEntity> {
    return await this.movieService.create(dto)
  }

  @ApiOperation({
    summary: 'Update movie by id',
  })
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMovieDto): Promise<MovieEntity> {
    return this.movieService.update(id, dto)
  }

  @ApiOperation({
    summary: 'Delete movie by id',
  })
  @Delete(':id')
  @ApiHeader({name: 'X-Auth-Token', description: 'Authorization token', required: true})
  async remove(@Param('id') id: string) {
    await this.movieService.delete(id)
    return JSON.stringify({message: 'Movie deleted successfully.'})
  }












  @Get('headers')
  getHeaders(@Headers() headers: any) {
    return headers;
  }

  @Get('user-agent')
  getUserAgent(@Headers('user-agent') userAgent: string) {
    return {userAgent};
  }

  @Get('request')
  getRequest(@Req() req: Request) {
    return {
      method: req.method.toUpperCase(),
      url: req.url,
      headers: req.headers,
      query: req.query,
      params: req.params,
    }
  }
}

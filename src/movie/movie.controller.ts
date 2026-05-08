import {Body, Controller, Get, Post, Query, Headers, Req, Res, HttpException, Param, Put, Delete} from '@nestjs/common';
import { MovieService } from './movie.service';
import type {Request, Response} from 'express';
import {MovieEntity} from "./entities/movie.entity";
import {CreateMovieDto} from "./dto/create-movie.dto";
import {UpdateMovieDto} from "./dto/update-movie.dto";
import {UpdateResult} from "typeorm";
import {GetMoviesQueryDto} from "./dto/get-movies-query.dto";

@Controller('movie')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @Get()
  findAll(@Query() query: GetMoviesQueryDto): Promise<MovieEntity[]> {
    return this.movieService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<MovieEntity> {
    return this.movieService.findOne(id)
  }

  @Post()
  async create(@Body() dto: CreateMovieDto): Promise<MovieEntity> {
    return await this.movieService.create(dto)
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMovieDto): Promise<MovieEntity> {
    return this.movieService.update(id, dto)
  }

  @Delete(':id')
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

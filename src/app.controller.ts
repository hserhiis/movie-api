import {Body, Controller, Get, Post, UseFilters, UseGuards, UsePipes} from '@nestjs/common';
import { AppService } from './app.service';
import {StringToLowerCasePipe} from "./common/pipes/string-to-lower-case.pipe";
import {AuthGuard} from "./common/guards/auth.guard";
import {UserAgent} from "./common/decorators/user-agent.decorator";
import {Host} from "./common/decorators/host.decorator";
import {AllExceptionsFilter} from "./common/filters/all-exceptions.filter";
import {ApiTags} from "@nestjs/swagger";


@ApiTags('App')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return this.appService.getHello();
  }

  @UsePipes(StringToLowerCasePipe)
  @Post()
  create(@Body('title') title: string) {
    return title
  }

  @UseGuards(AuthGuard)
  @Get('@me')
  getProfile(@UserAgent() userAgent: string, @Host() host: string) {
    return {
      id: 1,
      name: 'Blanca',
      email: 'blanca.com',
      userAgent,
      host
    }
  }
}

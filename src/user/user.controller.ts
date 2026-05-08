import {Body, Controller, Delete, Get, Param, Patch, Post, Put} from '@nestjs/common';
import * as userService_1 from './user.service';
import {UserService} from "./user.service";
import {CreateUserDto} from "./dto/create-user.dto";
import {UpdateUserDto} from "./dto/update-user.dto";

@Controller('user')
export class UserController {
  constructor(private readonly userService: userService_1.UserService) {
  }

  @Get('/all')
  findAll() {
    return this.userService.findAll();
  }

  @Get('/:id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Post()
  add(@Body() dto: CreateUserDto) {
    return this.userService.addUser(dto)
  }

  @Put('/:id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.userService.update(id, dto)
  }

  @Patch('/:id')
  patch(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.userService.patch(id, dto)
  }

  @Delete('/:id')
  delete(@Param('id') id: string) {
    return this.userService.delete(id);
  }
}

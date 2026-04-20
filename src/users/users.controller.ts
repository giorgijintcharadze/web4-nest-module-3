import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { GetUsersParamDto } from './dtos/get-users.dto';
import { patchUserDto } from './dtos/patch-user.dto';
import { UsersService } from './provider/users.service';
import { ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';

@Controller('users')
@ApiTags('users')
export class UsersController {
  // @Post()
  // public createUser(@Body() request: any) {
  //   console.log(request);
  //   return 'you send post request ';
  // }
  // @Get('/:id{/:optional}')
  // public getUser(
  //   @Param() Param: { id: string; optional?: string },
  //   @Query() query: Record<string, string>,
  // ) {
  //   console.log(Param.id);
  //   console.log(query);
  // }

  constructor(private readonly usersService: UsersService) {}

  @Post()
  public createUsers(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createUser(createUserDto);
  }

  // @Get(`{/id}`)
  // @ApiOperation({
  //   summary: 'fetch',
  // })
  // @ApiQuery({
  //   name: 'limit',
  //   type: String,
  //   description: 'The upper limit of pages you want the pagination to return',
  //   required: false,
  // })
  // @ApiQuery({
  //   name: 'page',
  //   type: String,
  //   description:
  //     'The position of the page number that you want the API to return',
  //   required: false,
  // })
  // @ApiResponse({
  //   status: 200,
  //   description: 'Users fetched successfully based on the query',
  // })
  // public getUsers(
  //   @Param() getUsersParamDto: GetUsersParamDto,
  //   @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  //   @Query('limit', new DefaultValuePipe(1), ParseIntPipe) page: number,
  // ) {
  //   console.log(getUsersParamDto);

  //   return this.usersService.findAll(getUsersParamDto, limit, page);
  // }

  // @Patch()
  // public patchUser(@Body() patchUserDto: patchUserDto) {
  //   return 'you sent patch Request';
  // }

  @Post('create-Many')
  public createManyUsers(@Body() createUsersDto: CreateUserDto[]) {
    return this.usersService.createMany(createUsersDto);
  }
}

import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './users/users.entity';
import { GetUsersParamDto } from './users/dtos/get-users.dto';
import { CreateUserDto } from './users/dtos/create-user.dto';
import { FindOneUserByEmailProvider } from './users/providers/find-one-user-by-email.provider';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,

    private readonly findOneUserByEmailProvider: FindOneUserByEmailProvider,
  ) {}

  public async createUser(createUserDto: CreateUserDto) {
    // Check if user exists
    const existingUser = await this.usersRepository.findOne({
      where: { email: createUserDto.email },
    });

    // Hanlde error when user exits (later)

    let newUser = this.usersRepository.create(createUserDto);

    newUser = await this.usersRepository.save(newUser);

    return newUser;
  }

  // Method to find all Users
  public findAll(
    getUserParamDto: GetUsersParamDto,
    limit: number,
    page: number,
  ) {
    return [
      {
        firstName: 'John',
        email: 'john@doe.com',
      },
      {
        firstName: 'Alice',
        email: 'alice@doe.com',
      },
    ];
  }

  //   Find user by id
  public findOneById(id: string) {
    return {
      id: '1234',
      firstName: 'Giorgi',
      email: 'Mindia@gmail.com',
    };
  }

  public async findOneByEmail(email: string) {
    return await this.findOneUserByEmailProvider.findOneByEmail(email);
  }
}

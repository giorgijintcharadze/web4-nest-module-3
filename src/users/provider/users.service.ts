import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  RequestTimeoutException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users.entity';
import { UsersCreateManyProvider } from '../providers/users-create-many.provider';
import { CreateUserProvider } from '../providers/create-user.provider';
import { ConfigObject, ConfigService } from '@nestjs/config';
import { CreateUserDto } from '../dtos/create-user.dto';
import { FindOneUserByEmailProvider } from '../providers/find-one-user-by-email.provider';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,

    private readonly usersCreateManyProvider: UsersCreateManyProvider,

    private readonly createUserProvider: CreateUserProvider,

    private readonly configService: ConfigService,

    private readonly findOneUserByEmailProvider: FindOneUserByEmailProvider,
  ) {}

  public async createUser(createUserDto: CreateUserDto) {
    return await this.createUserProvider.createUser(createUserDto);
  }

  // Method to find all Users

  //   Find user by id
  public async findOneById(id: number) {
    let user: User | null = null;

    try {
      user = await this.usersRepository.findOneBy({
        id,
      });
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process request at this time, please try again later',
        {
          description: 'Error connecting to the database',
        },
      );
    }

    if (!user) {
      throw new InternalServerErrorException('user not found', {
        description: `User with id ${id} not found`,
      });
    }

    return user;
  }
  public async createMany(createUsersDto: CreateUserDto[]) {
    return this.usersCreateManyProvider.UsersCreateManyProvider(createUsersDto);
  }

  public async findOneByEmail(email: string) {
    return await this.findOneUserByEmailProvider.findOneByEmail(email);
  }
}

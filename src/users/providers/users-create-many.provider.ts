import { Injectable, RequestTimeoutException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { createUserDto } from '../dtos/create-user.dto';
import { User } from '../users.entity';

@Injectable()
export class UsersCreateManyProvider {
  constructor(private readonly dataSource: DataSource) {}

  public async UsersCreateManyProvider(createUsersDto: createUserDto[]) {
    let newUsers: User[] = [];

    const queryRunner = this.dataSource.createQueryRunner();

    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();
    } catch (error) {
      throw new RequestTimeoutException('could not connect');
    }

    try {
      for (const user of createUsersDto) {
        let newUser = queryRunner.manager.create(User, user);
        let result = await queryRunner.manager.save(newUser);
        newUsers.push(result);
      }

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();

      throw new RequestTimeoutException('could not complite the trasaction', {
        description: String(''),
      });
    } finally {
    }
    try {
      await queryRunner.release();
    } catch (error) {
      throw new RequestTimeoutException('could not realase query connection ');
    }

    return newUsers;
  }
}

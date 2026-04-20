import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/provider/users.service';
import { SignInDto } from '../dtos/sign.in.dto';
import { SignInProvider } from '../providers/sign-in.provider';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private readonly userService: UsersService,

    private readonly signInProvider: SignInProvider,
  ) {}

  public signIn(signInDto: SignInDto) {
    return this.signInProvider.signIn(signInDto);
  }
}

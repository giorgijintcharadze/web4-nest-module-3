import { Body, Controller, Post } from '@nestjs/common';
import { SignInDto } from './dtos/sign.in.dto';
import { AuthService } from './provider/auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Post()
  public async signIn(@Body() signInDto: SignInDto) {
    return this.authservice.signIn(signInDto);
  }
}

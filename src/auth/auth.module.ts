import { Module, forwardRef } from '@nestjs/common';

// import { AuthController } from './auth.controller';
// import { AuthService } from './providers/auth.service';
import { BcryptProvider } from './providers/bcrypt.provider';
import { UsersModule } from 'src/users/users.module';
import { HashingProvider } from './providers/hashing.provider';
import { SignInProvider } from './providers/sign-in.provider';
import { AuthService } from './provider/auth.service';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthController } from './auth.controller';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    {
      provide: HashingProvider,
      useClass: BcryptProvider,
    },
    SignInProvider,
  ],
  imports: [
    forwardRef(() => UsersModule),
    JwtModule.register({
      secret: 'mySuperSecret',
      signOptions: {
        expiresIn: '1',
        issuer: 'my-nest-api',
        audience: 'my-react-client',
      },
    }),
  ],
  exports: [AuthService, HashingProvider],
})
export class AuthModule {}

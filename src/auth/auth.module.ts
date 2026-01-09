import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { UserModule } from 'src/user/user.module';

import { JwtModule } from '@nestjs/jwt/dist/jwt.module';
import { ConfigModule } from '@nestjs/config/dist/config.module';

@Module({
  imports: [UserModule, ConfigModule.forRoot(),JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '3660s' },
    }),],

  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}

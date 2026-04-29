import { Module } from '@nestjs/common';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { UserService } from './users/user.service';
import { RedisService } from './redis/redis.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, UserService, RedisService],
})
export class AppModule {}
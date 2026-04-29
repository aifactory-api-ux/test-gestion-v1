import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../users/user.service';
import { RedisService } from '../redis/redis.service';
import { signJwt, verifyRefreshToken, signRefreshToken } from '../../shared/utils/jwt';
import { LoginRequestDto, LoginResponseDto } from './dto/login.dto';
import { VerifyTokenRequestDto, VerifyTokenResponseDto } from './dto/verify-token.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly redisService: RedisService,
  ) {}

  async login(dto: LoginRequestDto): Promise<LoginResponseDto> {
    const user = await this.userService.findByEmail(dto.email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.userService.validatePassword(user, dto.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { userId: user.id, email: user.email };
    const accessToken = signJwt(payload);
    const refreshToken = signRefreshToken(payload);

    await this.redisService.set(
      `refresh:${user.id}`,
      refreshToken,
      60 * 60 * 24 * 7,
    );

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
    };
  }

  async verifyToken(dto: VerifyTokenRequestDto): Promise<VerifyTokenResponseDto> {
    const payload = verifyRefreshToken(dto.token);
    if (!payload) {
      return { valid: false };
    }
    return { valid: true, userId: payload.userId };
  }
}
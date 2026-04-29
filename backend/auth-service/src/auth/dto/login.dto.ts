import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginRequestDto {
  @IsEmail()
  email!: string;

  @IsString()
  @MinLength(6)
  password!: string;
}

export class LoginResponseDto {
  accessToken!: string;
  refreshToken!: string;
  user!: {
    id: number;
    email: string;
    fullName: string;
  };
}
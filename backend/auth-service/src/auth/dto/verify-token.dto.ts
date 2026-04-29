import { IsString } from 'class-validator';

export class VerifyTokenRequestDto {
  @IsString()
  token!: string;
}

export class VerifyTokenResponseDto {
  valid!: boolean;
  userId?: number;
}
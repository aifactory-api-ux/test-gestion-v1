import { IsString, IsNumber, IsOptional, IsEnum, Min } from 'class-validator';

export class ProjectUpdateDto {
  @IsString()
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  budget?: number;

  @IsEnum(['pending', 'active', 'completed', 'archived'])
  @IsOptional()
  status?: 'pending' | 'active' | 'completed' | 'archived';
}
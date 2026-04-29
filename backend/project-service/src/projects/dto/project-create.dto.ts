import { IsString, IsNumber, Min } from 'class-validator';

export class ProjectCreateDto {
  @IsString()
  name!: string;

  @IsString()
  description!: string;

  @IsNumber()
  @Min(0)
  budget!: number;
}
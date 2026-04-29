import { Module } from '@nestjs/common';
import { ProjectController } from './projects/project.controller';
import { ProjectService } from './projects/project.service';
import { PostgresService } from './postgres/postgres.service';
import { RedisService } from './redis/redis.service';

@Module({
  controllers: [ProjectController],
  providers: [ProjectService, PostgresService, RedisService],
})
export class AppModule {}
import { Controller, Get, Post, Patch, Delete, Body, Param, Headers, UnauthorizedException, HttpCode, HttpStatus } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectCreateDto } from './dto/project-create.dto';
import { ProjectUpdateDto } from './dto/project-update.dto';
import { verifyJwt } from '../../shared/utils/jwt';

@Controller('api/projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  private extractOwnerId(authorization: string): number {
    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid authorization header');
    }
    const token = authorization.substring(7);
    const payload = verifyJwt(token);
    if (!payload) {
      throw new UnauthorizedException('Invalid or expired token');
    }
    return payload.userId;
  }

  @Get()
  async findAll(@Headers('authorization') authorization: string) {
    const ownerId = this.extractOwnerId(authorization);
    return this.projectService.findAll(ownerId);
  }

  @Post()
  async create(@Headers('authorization') authorization: string, @Body() dto: ProjectCreateDto) {
    const ownerId = this.extractOwnerId(authorization);
    return this.projectService.create(ownerId, dto);
  }

  @Get(':id')
  async findOne(@Headers('authorization') authorization: string, @Param('id') id: string) {
    const ownerId = this.extractOwnerId(authorization);
    return this.projectService.findOne(parseInt(id, 10), ownerId);
  }

  @Patch(':id')
  async update(@Headers('authorization') authorization: string, @Param('id') id: string, @Body() dto: ProjectUpdateDto) {
    const ownerId = this.extractOwnerId(authorization);
    return this.projectService.update(parseInt(id, 10), ownerId, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Headers('authorization') authorization: string, @Param('id') id: string) {
    const ownerId = this.extractOwnerId(authorization);
    return this.projectService.delete(parseInt(id, 10), ownerId);
  }

  @Post('ai-suggestions')
  @HttpCode(HttpStatus.OK)
  getAiSuggestions(@Body() body: { name: string; description: string }) {
    return this.projectService.getAiSuggestions(body.name, body.description);
  }
}
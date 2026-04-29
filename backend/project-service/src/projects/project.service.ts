import { Injectable, NotFoundException } from '@nestjs/common';
import { PostgresService } from '../postgres/postgres.service';
import { Project } from './project.entity';
import { ProjectCreateDto } from './dto/project-create.dto';
import { ProjectUpdateDto } from './dto/project-update.dto';

@Injectable()
export class ProjectService {
  constructor(private readonly postgresService: PostgresService) {}

  private aiSuggestions: Record<string, string[]> = {
    software: ['Use agile methodology', 'Implement CI/CD pipeline', 'Add code review process'],
    marketing: ['Define target audience', 'Create content calendar', 'Set up analytics tracking'],
    research: ['Define research questions', 'Set up data collection methods', 'Plan statistical analysis'],
  };

  async findAll(ownerId: number): Promise<Project[]> {
    return this.postgresService.query<Project>(
      'SELECT id, name, description, budget, status, createdAt, updatedAt, ownerId FROM projects WHERE ownerId = $1 ORDER BY createdAt DESC',
      [ownerId],
    );
  }

  async findOne(id: number, ownerId: number): Promise<Project> {
    const project = await this.postgresService.queryOne<Project>(
      'SELECT id, name, description, budget, status, createdAt, updatedAt, ownerId FROM projects WHERE id = $1 AND ownerId = $2',
      [id, ownerId],
    );
    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }
    return project;
  }

  async create(ownerId: number, dto: ProjectCreateDto): Promise<Project> {
    const now = new Date().toISOString();
    const result = await this.postgresService.queryOne<Project>(
      `INSERT INTO projects (name, description, budget, status, ownerId, createdAt, updatedAt)
       VALUES ($1, $2, $3, 'pending', $4, $5, $5)
       RETURNING id, name, description, budget, status, createdAt, updatedAt, ownerId`,
      [dto.name, dto.description, dto.budget, ownerId],
    );
    return result!;
  }

  async update(id: number, ownerId: number, dto: ProjectUpdateDto): Promise<Project> {
    const existing = await this.findOne(id, ownerId);
    const updated = {
      ...existing,
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    const result = await this.postgresService.queryOne<Project>(
      `UPDATE projects SET name = $1, description = $2, budget = $3, status = $4, updatedAt = $5
       WHERE id = $6 AND ownerId = $7
       RETURNING id, name, description, budget, status, createdAt, updatedAt, ownerId`,
      [updated.name, updated.description, updated.budget, updated.status, updated.updatedAt, id, ownerId],
    );
    return result!;
  }

  async delete(id: number, ownerId: number): Promise<{ success: boolean }> {
    await this.findOne(id, ownerId);
    await this.postgresService.execute(
      'DELETE FROM projects WHERE id = $1 AND ownerId = $2',
      [id, ownerId],
    );
    return { success: true };
  }

  getAiSuggestions(name: string, description: string): string[] {
    const keywords = description.toLowerCase();
    for (const [key, suggestions] of Object.entries(this.aiSuggestions)) {
      if (keywords.includes(key)) {
        return suggestions;
      }
    }
    return ['Define clear objectives', 'Set realistic milestones', 'Establish communication plan'];
  }
}
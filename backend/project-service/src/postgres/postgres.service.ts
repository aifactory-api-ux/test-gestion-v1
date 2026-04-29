import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class PostgresService implements OnModuleDestroy {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      host: process.env.POSTGRES_HOST || 'db',
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      user: process.env.POSTGRES_USER || 'testuser',
      password: process.env.POSTGRES_PASSWORD || 'testpass',
      database: process.env.POSTGRES_DB || 'testgestion',
    });
  }

  async query<T>(text: string, params?: any[]): Promise<T[]> {
    const result = await this.pool.query(text, params);
    return result.rows as T[];
  }

  async queryOne<T>(text: string, params?: any[]): Promise<T | null> {
    const result = await this.pool.query(text, params);
    return (result.rows[0] as T) || null;
  }

  async execute(text: string, params?: any[]): Promise<void> {
    await this.pool.query(text, params);
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
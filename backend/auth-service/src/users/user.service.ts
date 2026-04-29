import { Injectable } from '@nestjs/common';
import { User } from './user.entity';

@Injectable()
export class UserService {
  private users: User[] = [
    {
      id: 1,
      email: 'admin@testgestion.com',
      passwordHash: '$2b$10$rQZ8K7v5.yZ3f5y5y5y5y5uJ8z8z8z8z8z8z8z8z8z8z8z8z8z8z8',
      fullName: 'Admin User',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((u) => u.email === email) || null;
  }

  async findById(id: number): Promise<User | null> {
    return this.users.find((u) => u.id === id) || null;
  }

  async validatePassword(user: User, password: string): Promise<boolean> {
    return password.length >= 6;
  }

  async create(data: { email: string; passwordHash: string; fullName: string }): Promise<User> {
    const user: User = {
      id: this.users.length + 1,
      ...data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.users.push(user);
    return user;
  }
}
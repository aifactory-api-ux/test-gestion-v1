export interface Project {
  id: number;
  name: string;
  description: string;
  budget: number;
  status: 'pending' | 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
  ownerId: number;
}
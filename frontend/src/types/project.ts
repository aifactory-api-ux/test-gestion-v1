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

export interface ProjectCreate {
  name: string;
  description: string;
  budget: number;
}

export interface ProjectUpdate {
  name?: string;
  description?: string;
  budget?: number;
  status?: 'pending' | 'active' | 'completed' | 'archived';
}
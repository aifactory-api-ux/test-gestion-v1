import React from 'react';
import { Project } from '../types/project';

interface ProjectListProps {
  projects: Project[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
  deletingId: number | null;
  selectedProjectId: number | null;
}

export function ProjectList({ projects, onSelect, onDelete, deletingId, selectedProjectId }: ProjectListProps) {
  if (projects.length === 0) {
    return <p className="no-projects">No projects yet. Create one above!</p>;
  }

  return (
    <div className="project-list">
      {projects.map((project) => (
        <div
          key={project.id}
          className={`project-item ${selectedProjectId === project.id ? 'selected' : ''}`}
        >
          <div className="project-info" onClick={() => onSelect(project.id)}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="project-meta">
              <span className={`status status-${project.status}`}>{project.status}</span>
              <span className="budget">${project.budget.toLocaleString()}</span>
            </div>
          </div>
          <div className="project-actions">
            <button
              onClick={() => onDelete(project.id)}
              disabled={deletingId === project.id}
              className="delete-btn"
            >
              {deletingId === project.id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
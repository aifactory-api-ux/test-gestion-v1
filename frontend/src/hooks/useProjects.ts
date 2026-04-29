import { useState, useCallback } from 'react';
import { Project, ProjectCreate, ProjectUpdate } from '../types/project';
import { fetchProjects, createProject, updateProject, deleteProject } from '../api/projects';

interface UseProjectsResult {
  projects: Project[];
  loading: boolean;
  error: string | null;
  createProject: (data: ProjectCreate) => Promise<void>;
  updateProject: (id: number, data: ProjectUpdate) => Promise<void>;
  deleteProject: (id: number) => Promise<void>;
  fetchProjects: () => Promise<void>;
  selectedProject: Project | null;
  selectProject: (id: number) => void;
}

export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const fetchProjectsAction = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProjects();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  }, []);

  const createProjectAction = useCallback(async (data: ProjectCreate) => {
    setLoading(true);
    setError(null);
    try {
      const project = await createProject(data);
      setProjects((prev) => [project, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProjectAction = useCallback(async (id: number, data: ProjectUpdate) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await updateProject(id, data);
      setProjects((prev) => prev.map((p) => (p.id === id ? updated : p)));
      setSelectedProject(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProjectAction = useCallback(async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (selectedProject?.id === id) {
        setSelectedProject(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [selectedProject]);

  const selectProject = useCallback((id: number) => {
    const project = projects.find((p) => p.id === id) || null;
    setSelectedProject(project);
  }, [projects]);

  return {
    projects,
    loading,
    error,
    createProject: createProjectAction,
    updateProject: updateProjectAction,
    deleteProject: deleteProjectAction,
    fetchProjects: fetchProjectsAction,
    selectedProject,
    selectProject,
  };
}
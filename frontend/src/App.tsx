import React from 'react';
import { useAuth } from './hooks/useAuth';
import { useProjects } from './hooks/useProjects';
import { LoginForm } from './components/LoginForm';
import { ProjectList } from './components/ProjectList';
import { ProjectForm } from './components/ProjectForm';

function App() {
  const { user, accessToken, loading: authLoading, error: authError, login, logout } = useAuth();
  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    createProject,
    updateProject,
    deleteProject,
    fetchProjects,
    selectedProject,
    selectProject,
  } = useProjects();

  React.useEffect(() => {
    if (accessToken) {
      fetchProjects();
    }
  }, [accessToken, fetchProjects]);

  const handleLogin = async (data: { email: string; password: string }) => {
    await login(data);
  };

  const handleCreateProject = async (data: { name: string; description: string; budget: number }) => {
    await createProject(data);
  };

  const handleUpdateProject = async (id: number, data: { name?: string; description?: string; budget?: number; status?: string }) => {
    await updateProject(id, data);
  };

  const handleDeleteProject = async (id: number) => {
    await deleteProject(id);
  };

  if (authLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return (
      <div className="app">
        <h1>Test Gestion</h1>
        {authError && <div className="error">{authError}</div>}
        <LoginForm onSubmit={handleLogin} loading={authLoading} error={authError} />
      </div>
    );
  }

  return (
    <div className="app">
      <header>
        <h1>Test Gestion</h1>
        <div className="user-info">
          <span>Welcome, {user.fullName}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <main>
        {projectsError && <div className="error">{projectsError}</div>}

        <section className="project-form-section">
          <h2>Create New Project</h2>
          <ProjectForm onSubmit={handleCreateProject} loading={projectsLoading} />
        </section>

        <section className="project-list-section">
          <h2>Your Projects</h2>
          <ProjectList
            projects={projects}
            onSelect={selectProject}
            onDelete={handleDeleteProject}
            deletingId={null}
            selectedProjectId={selectedProject?.id || null}
          />
        </section>

        {selectedProject && (
          <section className="project-edit-section">
            <h2>Edit Project</h2>
            <ProjectForm
              onSubmit={(data) => handleUpdateProject(selectedProject.id, data)}
              loading={projectsLoading}
              initialValues={selectedProject}
            />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
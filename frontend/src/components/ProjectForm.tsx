import React, { useState, useEffect } from 'react';
import { Project, ProjectCreate, ProjectUpdate } from '../types/project';
import { getProjectAiSuggestions } from '../api/projects';

interface ProjectFormProps {
  onSubmit: (data: ProjectCreate | ProjectUpdate) => Promise<void>;
  loading: boolean;
  initialValues?: Project;
}

export function ProjectForm({ onSubmit, loading, initialValues }: ProjectFormProps) {
  const [name, setName] = useState(initialValues?.name || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [budget, setBudget] = useState(initialValues?.budget?.toString() || '');
  const [status, setStatus] = useState(initialValues?.status || 'pending');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (name && description && !initialValues) {
      const timer = setTimeout(async () => {
        try {
          const sugg = await getProjectAiSuggestions(name, description);
          setSuggestions(sugg);
        } catch {
          setSuggestions([]);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [name, description, initialValues]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name,
      description,
      budget: parseFloat(budget),
      ...(initialValues ? { status } : {}),
    };
    await onSubmit(data as ProjectCreate | ProjectUpdate);
    if (!initialValues) {
      setName('');
      setDescription('');
      setBudget('');
      setSuggestions([]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="project-form">
      <div className="form-group">
        <label htmlFor="name">Project Name</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="budget">Budget</label>
        <input
          type="number"
          id="budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          required
          min="0"
          step="0.01"
          disabled={loading}
        />
      </div>

      {initialValues && (
        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            disabled={loading}
          >
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      )}

      {suggestions.length > 0 && !initialValues && (
        <div className="ai-suggestions">
          <button
            type="button"
            onClick={() => setShowSuggestions(!showSuggestions)}
            className="suggestions-toggle"
          >
            AI Suggestions {showSuggestions ? '▲' : '▼'}
          </button>
          {showSuggestions && (
            <ul className="suggestions-list">
              {suggestions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <button type="submit" disabled={loading}>
        {loading ? 'Processing...' : initialValues ? 'Update Project' : 'Create Project'}
      </button>
    </form>
  );
}
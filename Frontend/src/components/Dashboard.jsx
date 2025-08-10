// src/pages/DashboardPage.js
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { CreateProjectForm } from '../components/CreateProjectForm';
import { ProjectItem } from './ProjectItems';


export const Dashboard = () => {
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({ totalProjects: 0, totalVersions: 0 });

  const fetchProjects = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/user/dashboard', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects(res.data.projects || []);
      setStats(res.data.stats || {});
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">📂 Your Projects</h1>

      <CreateProjectForm onCreated={fetchProjects} />

      <p className="text-sm text-gray-400 mb-4">
        Total Projects: {stats.totalProjects} | Total Versions: {stats.totalVersions}
      </p>

      <div className="grid gap-4">
        {projects.length === 0 ? (
          <p className="text-yellow-300">No projects yet. Create one!</p>
        ) : (
          projects.map((project) => (
            <ProjectItem key={project._id} project={project} onUpdate={fetchProjects} />
          ))
        )}
      </div>
    </div>
  );
};

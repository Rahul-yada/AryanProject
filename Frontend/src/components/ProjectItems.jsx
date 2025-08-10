import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const ProjectItem = ({ project, onUpdate }) => {
  const { token } = useAuth();

  const navigate = useNavigate();

  const deleteProject = async () => {
    if (!window.confirm('Delete this project?')) return;
    await axios.delete(`http://localhost:4000/api/document/${project._id}`, {
      headers: { Authorization: token }
    });
    onUpdate();
  };

  const forkProject = async () => {
    await axios.post(`http://localhost:4000/api/document/fork/${project._id}`, {}, {
      headers: { Authorization: token }
    });
    onUpdate();
  };

  return (
    <div className="p-4 bg-gray-800 rounded">
      <div className="flex justify-between items-center">
        <h2 className="font-bold">{project.name}</h2>
        <div className="flex gap-2">
          <button className="bg-blue-500 px-2 py-1 rounded" onClick={() => navigate(`/editor/${project._id}`)}>
            Open
          </button>
          <button className="bg-yellow-500 px-2 py-1 rounded" onClick={forkProject}>
            Fork
          </button>
          <button className="bg-red-500 px-2 py-1 rounded" onClick={deleteProject}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

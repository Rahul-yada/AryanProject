// src/components/CreateProjectForm.js
import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export const CreateProjectForm = ({ onCreated }) => {
  const [name, setName] = useState('');
  const { token } = useAuth();
  const navigate = useNavigate();

  const createProject = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:4000/api/document/create',
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setName('');
      onCreated(); // refresh project list (optional, in case you return to dashboard)

      // ✅ Redirect to newly created editor page
      const newId = res.data?.data?._id;
      if (newId) {
        toast.success('✅ Project created successfully');
        
        setName('');
        onCreated();
        navigate(`/editor/${newId}`);
      } else {
        alert('Project created but ID not returned.');
      }

    } catch (err) {
      console.error('Create error:', err);
      alert('Error creating project. Please try again.');
    }
  };

  return (
    <form onSubmit={createProject} className="flex gap-2 mb-2">
      <input
        className="p-2 text-black rounded"
        placeholder="New project name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <button type="submit" className="bg-green-500 px-3 py-2 rounded text-white">
        Create
      </button>
    </form>
  );
};

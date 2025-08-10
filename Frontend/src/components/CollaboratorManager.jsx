import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useEditor } from '../context/EditorContext';
import axios from 'axios';

export const CollaboratorManager = ({ docId })  => {
  const { token } = useAuth();
  const { userRole } = useEditor();

  const [targetUser, setTargetUser] = useState('');
  const [newRole, setNewRole] = useState('viewer');
  const [message, setMessage] = useState('');

  const handleChangeRole = async () => {
    try {
      const res = await axios.post(
        `http://localhost:4000/api/document/collaborators/${docId}`,
        { userId: targetUser, role: newRole },
        { headers: { Authorization: token } }
      );
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error');
    }
  };

  if (userRole !== 'owner') return null;

  return (
    <div className="bg-gray-800 p-4 mt-4 rounded text-white">
      <h3 className="text-lg font-bold mb-2">Manage Collaborators</h3>

      <input
        type="text"
        value={targetUser}
        onChange={(e) => setTargetUser(e.target.value)}
        placeholder="User ID or Email"
        className="p-2 rounded w-full text-black mb-2"
      />

      <select
        value={newRole}
        onChange={(e) => setNewRole(e.target.value)}
        className="p-2 rounded w-full text-black mb-2"
      >
        <option value="editor">Editor</option>
        <option value="viewer">Viewer</option>
      </select>

      <button
        onClick={handleChangeRole}
        className="bg-blue-600 px-4 py-1 rounded"
      >
        Update Role
      </button>

      {message && <p className="mt-2 text-green-300">{message}</p>}
    </div>
  );
}

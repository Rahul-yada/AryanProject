import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useEditor } from '../context/EditorContext';
import { VersionItem } from './VersionItem';


export const VersionControl = ({ docId }) => {
  const { token, user } = useAuth();
  const { code, userRole } = useEditor();
  
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');
  const [diff, setDiff] = useState(null);


  const fetchHistory = async () => {
    const res = await axios.get(`http://localhost:4000/api/version/history/${docId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    
    setHistory(res.data.versions.reverse()); 
  };

  useEffect(() => {
    fetchHistory();
  }, [docId]);

  const commitVersion = async () => {
    if (!message) return alert('Please enter a commit message.');
    await axios.post(
      'http://localhost:4000/api/version/commit',
      { documentId: docId, content: code, message },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setMessage('');
    fetchHistory();
  };

  const compareVersions = async (v1, v2) => {
    const res = await axios.get(
      `http://localhost:4000/api/version/compare?v1=${v1}&v2=${v2}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setDiff(res.data);
  };

  return (
    <div className="mt-4 bg-gray-800 p-4 rounded text-white">
      <h2 className="text-xl font-bold mb-2">🗂 Version Control</h2>

      {['owner', 'editor'].includes(userRole) && (
  <>
    <div className="flex gap-2 mb-3">
      <input
        className="text-black p-2 rounded w-full"
        placeholder="Commit message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={commitVersion} className="bg-green-600 px-4 rounded">
        Commit
      </button>
    </div>
  </>
)}


      {history.length === 0 ? (
  <p className="text-gray-400">No versions yet. Start by committing one.</p>
) : (
  history.map((v, i) => (
    <VersionItem
      key={v._id}
      version={v}
      onRefresh={fetchHistory}
      onCompare={compareVersions}
    />
  ))
)}


      {diff && (
        <div className="mt-4 bg-black p-3 text-sm overflow-x-auto max-h-60 rounded">
          <h3 className="text-yellow-400 font-bold mb-1">🔍 Version Comparison:</h3>
          <div className="flex gap-4">
            <div className="w-1/2">
              <h4 className="underline">Version A</h4>
              <pre>{diff.version1}</pre>
            </div>
            <div className="w-1/2">
              <h4 className="underline">Version B</h4>
              <pre>{diff.version2}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

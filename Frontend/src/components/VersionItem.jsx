import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export const VersionItem = ({ version, onRefresh, onCompare }) => {
  const { token } = useAuth();

  const revertVersion = async () => {
    if (!window.confirm('Revert to this version?')) return;
    await axios.post(
      `http://localhost:4000/api/version/revert/${version._id}`,
      {},
      { headers: { Authorization: token } }
    );
    onRefresh();
  };

  return (
    <div className="p-2 bg-gray-700 rounded">
      <div className="flex justify-between items-center text-sm">
        <div>
          <p className="font-bold">{version.message}</p>
          <p className="text-gray-300">by {version.author?.username || 'Unknown'} — {new Date(version.createdAt).toLocaleString()}</p>
        </div>
        <div className="flex gap-2">
          <button
            className="bg-yellow-500 px-2 py-1 rounded text-xs"
            onClick={revertVersion}
          >
            Revert
          </button>
          <button
            className="bg-indigo-500 px-2 py-1 rounded text-xs"
            onClick={() => onCompare(version._id, version._id)}
          >
            Compare
          </button>
        </div>
      </div>
    </div>
  );
}

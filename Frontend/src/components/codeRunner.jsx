import { useEditor } from '../context/EditorContext';
import axios from 'axios';
import { useState } from 'react';

export const CodeRunner = () => {
  const { code, executionResult, setExecutionResult } = useEditor();
  const [loading, setLoading] = useState(false);

  const runCode = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:4000/api/code/execute', { code });
      const { output, error } = res.data;
      setExecutionResult(output || error || 'No output');
    } catch (err) {
      setExecutionResult('❌ Error executing code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <button
        onClick={runCode}
        disabled={loading}
        className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded text-white"
      >
        ▶️ Run Code
      </button>

      <div className="bg-gray-800 text-white mt-2 p-3 rounded max-h-60 overflow-y-auto text-sm">
        <h4 className="font-semibold mb-1">🖥 Output:</h4>
        {loading ? <p>Running...</p> : <pre>{executionResult || 'Nothing yet.'}</pre>}
      </div>
    </div>
  );
};

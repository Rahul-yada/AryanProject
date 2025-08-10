import { useEditor } from '../context/EditorContext';
import { useState } from 'react';
import axios from 'axios';

export const AIHelper = () => {
  const { code, setAiResponse, aiResponse } = useEditor();
  const [loading, setLoading] = useState(false);

  const askAI = async (type) => {
    setLoading(true);
    let endpoint = '';
    if (type === 'explain') endpoint = 'explain';
    if (type === 'refactor') endpoint = 'refactor';
    if (type === 'summarize') endpoint = 'summarize';

    try {
      const res = await axios.post(`http://localhost:4000/api/ai/${endpoint}`, { code });
    
      setAiResponse(res.data.result.trim());
    } catch (err) {
      setAiResponse('Error fetching AI response');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded mb-4">
      <h2 className="text-xl font-bold mb-2">🤖 AI Assistant</h2>
      <div className="flex gap-2 mb-2">
        <button className="bg-indigo-500 px-3 py-1 rounded" onClick={() => askAI('explain')}>
          Explain
        </button>
        <button className="bg-green-500 px-3 py-1 rounded" onClick={() => askAI('refactor')}>
          Refactor
        </button>
        <button className="bg-yellow-500 px-3 py-1 rounded" onClick={() => askAI('summarize')}>
          Summarize
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <pre className="bg-black p-2 rounded text-sm overflow-x-auto max-h-60">
          {aiResponse || 'AI output will appear here.'}
        </pre>
      )}
    </div>
  );
}

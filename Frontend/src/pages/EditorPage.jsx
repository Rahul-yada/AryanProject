import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useEditor } from '../context/EditorContext';
import { useAuth } from '../context/AuthContext';
import { CodeEditor } from '../components/codeEditor';
import { CodeRunner } from '../components/codeRunner';
import { AIHelper } from '../components/AIHelper';
import { VersionControl } from '../components/versionControl';
import { CollaboratorManager } from '../components/CollaboratorManager';

export const EditorPage = () => {
  const { id } = useParams();
  const { token, user } = useAuth(); 
  const { setCode, setUserRole, userRole } = useEditor();
  const [docName, setDocName] = useState('');
 

  useEffect(() => {
    const loadDocument = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/document/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const doc = res.data.data;
        setDocName(doc.name);
        setCode(doc.latestContent);

        if (!user) {
          setUserRole('viewer');
          return;
        }

        if (doc.owner === user._id) {
          setUserRole('owner');
        } else {
          const found = doc.collaborators.find(c => c.user === user._id);
          
          setUserRole(found?.role || 'viewer');
        }

      } catch (err) {
        console.error('Load document error:', err);
        setUserRole('viewer');
      }
    };

    loadDocument();
  }, [id, token, user, setCode, setUserRole]);

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-xl font-bold mb-4">📝 Editing: {docName}</h1>

      <AIHelper />

      {userRole !== 'viewer' ? (
        <>
          <CodeEditor docId={id} />
          <CodeRunner />
          <VersionControl docId={id} />
        </>
      ) : (
        <p className="text-yellow-400">🔒 You have read-only access to this document.</p>
      )}

      {userRole === 'owner' && <CollaboratorManager docId={id} />}
    </div>
  );
};

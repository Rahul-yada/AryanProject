import Editor from '@monaco-editor/react';
import { useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { useEditor } from '../context/EditorContext';

export const CodeEditor = ({ docId }) => {
  const { code, setCode, userRole } = useEditor();
  const socketRef = useRef(null);

  useEffect(() => {
    // Connect socket
    socketRef.current = io('http://localhost:4000');

    // Join the specific document room
    socketRef.current.emit('join-room', docId);

    // Receive updated code from others
    socketRef.current.on('code-update', (value) => {
      setCode(value);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, [docId, setCode]);

  const handleChange = (value) => {
    setCode(value);
    socketRef.current.emit('code-change', { docId, value });
  };

  if (userRole === 'viewer') {
    return <p className="text-yellow-300">🔒 Read-only mode enabled (viewer)</p>;
  }

  return (
    <Editor
      height="85vh"
      language="javascript"
      theme="vs-dark"
      value={code}
      onChange={handleChange}
    />
  );
};

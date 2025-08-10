import { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

const EditorContext = createContext();

export const EditorProvider = ({ children }) => {
  const [code, setCode] = useState('// Start coding here');
  const [aiResponse, setAiResponse] = useState('');
  const [executionResult, setExecutionResult] = useState('');
  const [userRole, setUserRole] = useState('');
  

  return (
    <EditorContext.Provider value={{ code, setCode, aiResponse, setAiResponse, executionResult, setExecutionResult,userRole, setUserRole }}>
      {children}
    </EditorContext.Provider>
  );
};

export const useEditor = () => useContext(EditorContext);

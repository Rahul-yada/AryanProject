import { Navigate } from "react-router-dom";
import { AuthForm } from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

export const Home = () => {

  const { token } = useAuth();

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="p-6 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-4">⚡ AI Code Editor</h1>
      <AuthForm />
      <p className="mt-4 text-gray-400">
        Login or register to access your projects and start coding collaboratively with AI assistance and version control.
      </p>
    </div>
  );
};

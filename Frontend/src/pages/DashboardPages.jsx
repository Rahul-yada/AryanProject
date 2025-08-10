import { Dashboard } from "../components/Dashboard";


export const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-4">📊 Project Dashboard</h1>
      <Dashboard />
      <button>Logout</button>
    </div>
  );
}

import { Navigate, Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { ability } from "./ability";

export function Dashboard() {
  if (ability.rules.length === 0) return <Navigate to="/login" replace />;
  return (
    <div>
      <Navbar />
      <Outlet />
    </div>
  );
}

export default Dashboard;

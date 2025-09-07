import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

// Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import StoreList from "./pages/user/StoreList";
import AdminDashboard from "./pages/admin/AdminDashboard";
import OwnerDashboard from "./pages/owner/OwnerDashboard";

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Role-based Routes */}
        <Route
          path="/stores"
          element={
            user?.role === "NORMAL" ? <StoreList /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/admin"
          element={
            user?.role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/owner"
          element={
            user?.role === "OWNER" ? <OwnerDashboard /> : <Navigate to="/login" />
          }
        />

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
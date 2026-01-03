import './App.css'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from './pages/login/Login'
import Register from './pages/register/Register'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Dashboard from './pages/dashboard/Dashboard';

import ProtectedRoute from './routes/protectedroute/ProtectedRoute';
import PublicRoute from './routes/publicroute/PublicRoute';
import PageNotFound from './pages/pagenotfound/PageNotFound'
import MenuBar from './components/menubar/Menubar';
import Explore from './components/explore/Explore';
import ManageUsers from './components/manageusers/ManageUsers';
import ResetPassword from './pages/resetpassword/ResetPassword';
import ForgotPassword from './pages/forgotpassword/ForgotPassword';


function App() {
  const location = useLocation();
  const hideMenuRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];
  return (
    <>
      {!hideMenuRoutes.includes(location.pathname) && <MenuBar />}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="colored"
        newestOnTop
        closeOnClick
        pauseOnHover
      />

      <div className="app-wrapper fade-in">
        {location.pathname !== "/login" && <MenuBar />}
        <Routes>
          <Route path="/register" element={<PublicRoute element={<Register />} />} />

          <Route path="/login" element={<PublicRoute element={<Login />} />} />

          <Route path="/explore" element={<Explore />} />

          <Route path="/users" element={<ManageUsers />} />

          <Route path="/" element={<Navigate to="/login" replace />} />

          <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} allowedRoles={["ROLE_USER", "ROLE_ADMIN"]} />} />

          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />


          <Route path="*" element={<PageNotFound />} />

        </Routes>
      </div>
    </>
  );
}

export default App

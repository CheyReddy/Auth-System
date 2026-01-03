import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import "./MenuBar.css";

const MenuBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { auth, setAuthData } = useContext(AppContext);

  const isActive = (path: string) => location.pathname === path;

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setAuthData(null, null);
    navigate("/login");
  };

  const isAdmin = auth.role === "ROLE_ADMIN";

  return (
    <nav className="menu-bar">
      <div className="menu-left">
        <span className="brand">Auth-System🔐</span>

        <Link className={isActive("/dashboard") ? "active" : ""} to="/dashboard">
          Dashboard
        </Link>

        <Link className={isActive("/explore") ? "active" : ""} to="/explore">
          Explore
        </Link>

        {isAdmin && (
          <Link className={isActive("/users") ? "active" : ""} to="/users">
            Manage Users
          </Link>
        )}
      </div>

      <div className="menu-right">
        {auth.token ? (
          <>
            {/* <div className="profile">
              <img src="" alt="Profile" />
              <div className="dropdown">
                <span>Settings</span>
                <span>Activity Log</span>
                <span className="divider"></span>
                <span onClick={logoutHandler}>Logout</span>
              </div>
            </div> */}

            <button className="logout-btn" onClick={logoutHandler}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" style={{color:'#fff', textDecoration:"none"}}>Login</Link>
        )}
      </div>
    </nav>
  );
};

export default MenuBar;

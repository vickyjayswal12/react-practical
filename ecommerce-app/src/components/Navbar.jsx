import { Link, useNavigate } from "react-router-dom";
import { getUser, logout, isLoggedIn } from "../utils/auth";
import logo from "../assets/Logo.png";
const Navbar = () => {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand d-flex align-items-center" to="/">
        <img src={logo} alt="Logo" height="40" className="me-2" />
      </Link>

      {isLoggedIn() ? (
        <div className="d-flex align-items-center">
          <Link className="btn btn-outline-light me-3" to="/products">
            Products
          </Link>
          <div className="text-white">
            Welcome, {user.username}
            <button onClick={handleLogout} className="btn btn-danger ms-3">
              Logout
            </button>
          </div>
        </div>
      ) : (
        <div>
          <Link className="btn btn-outline-light me-2" to="/login">
            Login
          </Link>
          <Link className="btn btn-outline-light" to="/signup">
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

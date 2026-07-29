import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCarSide,
} from "react-icons/fa";
import { loginUser } from "../../api/authService";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await loginUser(formData);

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      navigate("/profile");
    } catch (err) {
      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="overlay">

        <div className="login-card">

          <div className="text-center mb-4">

            <div className="logo-circle">
              <FaCarSide />
            </div>

            <h2 className="login-title">
              Vehicle Rental
            </h2>

            <p className="login-subtitle">
              Welcome Back
            </p>

          </div>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Username */}

            <div className="mb-3">

              <label className="form-label">
                Username
              </label>

              <div className="input-group custom-input">

                <span className="input-group-text">
                  <FaUser />
                </span>

                <input
                  type="text"
                  name="username"
                  className="form-control"
                  placeholder="Enter Username"
                  value={formData.username}
                  onChange={handleChange}
                />

              </div>

            </div>

            {/* Password */}

            <div className="mb-3">

              <label className="form-label">
                Password
              </label>

              <div className="input-group custom-input">

                <span className="input-group-text">
                  <FaLock />
                </span>

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control"
                  placeholder="Enter Password"
                  value={formData.password}
                  onChange={handleChange}
                />

                <button
                  type="button"
                  className="btn btn-light border"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

            </div>

            {/* Remember */}

            <div className="d-flex justify-content-between align-items-center mb-4">

              <div className="form-check">

                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                />

                <label
                  className="form-check-label"
                  htmlFor="remember"
                >
                  Remember Me
                </label>

              </div>

              <a
                href="#"
                className="forgot-link"
              >
                Forgot Password?
              </a>

            </div>

            {/* Button */}

            <button
              type="submit"
              className="btn login-btn w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Logging In...
                </>
              ) : (
                "Login"
              )}
            </button>

          </form>

          <hr />

          <p className="text-center mt-3 text-white">

            Don't have an account?

            <Link
              to="/register"
              className="register-link ms-2"
            >
              Register
            </Link>

          </p>

        </div>

      </div>
    </div>
  );
}

export default Login;
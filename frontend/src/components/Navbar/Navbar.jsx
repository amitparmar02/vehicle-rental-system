import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaCarSide, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext.jsx";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setExpanded(false);
    navigate("/login");
  };

  const closeMenu = () => setExpanded(false);

  return (
    <nav className={`vr-navbar navbar navbar-expand-lg fixed-top ${scrolled ? "vr-navbar--scrolled" : ""}`}>
      <div className="container">
        <Link className="vr-brand navbar-brand" to="/" onClick={closeMenu}>
          <span className="vr-brand-icon">
            <FaCarSide />
          </span>
          DriveNest
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <NavLink end to="/" className="nav-link vr-nav-link" onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link vr-nav-link" onClick={closeMenu}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link vr-nav-link" onClick={closeMenu}>
                Contact
              </a>
            </li>

            {!isAuthenticated && (
              <>
                <li className="nav-item ms-lg-2">
                  <Link to="/login" className="btn btn-outline-royal btn-sm px-4" onClick={closeMenu}>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/register" className="btn btn-royal btn-sm px-4" onClick={closeMenu}>
                    Register
                  </Link>
                </li>
              </>
            )}

            {isAuthenticated && (
              <>
                <li className="nav-item ms-lg-2">
                  <Link to="/profile" className="nav-link vr-nav-link vr-nav-icon-link" onClick={closeMenu}>
                    <FaUserCircle className="me-1" /> Profile
                  </Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-royal btn-sm px-4" onClick={handleLogout}>
                    <FaSignOutAlt className="me-1" /> Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

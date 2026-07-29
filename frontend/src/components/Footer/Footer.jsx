import React from "react";
import { Link } from "react-router-dom";
import {
  FaCarSide,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="vr-footer">
      <div className="container py-5">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="vr-footer-brand">
              <span className="vr-brand-icon">
                <FaCarSide />
              </span>
              DriveNest
            </Link>
            <p className="vr-footer-text mt-3">
              Premium self-drive and chauffeured vehicles, ready whenever your
              next journey is. Built for people who don't like to wait.
            </p>
            <div className="d-flex gap-2 mt-4">
              <a href="#" aria-label="Facebook" className="vr-social-icon">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Instagram" className="vr-social-icon">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Twitter" className="vr-social-icon">
                <FaTwitter />
              </a>
              <a href="#" aria-label="LinkedIn" className="vr-social-icon">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="vr-footer-heading">Company</h6>
            <ul className="vr-footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="vr-footer-heading">Quick Links</h6>
            <ul className="vr-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
              <li><a href="#categories">Categories</a></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h6 className="vr-footer-heading">Contact</h6>
            <ul className="vr-footer-contact">
              <li>
                <FaMapMarkerAlt className="me-2" />
                21 Marina Boulevard, Rajkot, Gujarat
              </li>
              <li>
                <FaPhoneAlt className="me-2" />
                +91 98765 43210
              </li>
              <li>
                <FaEnvelope className="me-2" />
                support@drivenest.com
              </li>
            </ul>
          </div>
        </div>

        <hr className="vr-footer-divider" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="vr-footer-copy mb-0">
            © {year} DriveNest. All rights reserved.
          </p>
          <div className="d-flex gap-3">
            <a href="#" className="vr-footer-legal">Privacy Policy</a>
            <a href="#" className="vr-footer-legal">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

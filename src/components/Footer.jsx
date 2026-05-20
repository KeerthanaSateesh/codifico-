import React from "react";
import { useNavigate } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();
  return (
    <footer className="site-footer">
      <div className="footer-container">
        
        <div className="footer-left">
          <h3>Codifico Express</h3>
          <p>Building modern web experiences with performance & design.</p>
        </div>

         <div className="footer-links">
          <p onClick={() => navigate("/")}>Home</p>
          <p onClick={() => navigate("/Services")}>Services</p>
          <p onClick={() => navigate("/Apply")}>Apply Internship</p>
          <p onClick={() => navigate("/Contact")}>Contact</p>
        </div>

        <div className="footer-right">
          <p>© 2025 Codifico Express</p>
          <p>All rights reserved</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
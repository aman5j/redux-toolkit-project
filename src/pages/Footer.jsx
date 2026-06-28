import React from "react";
import "./Footer.css";
import { NavLink } from "react-router-dom"

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <NavLink href="/" className="footer-logo">

          <svg
            className="logo-icon"
            viewBox="0 0 33 33"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="16.5" cy="16.5" r="15" fill="#2563eb" />
          </svg>

          Redux

        </NavLink>


        <p className="footer-description">
          Open-source library of over 400+ web components and interactive
          elements built for better web.
        </p>


        <ul className="footer-links">

          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>

        </ul>


        <span className="copyright">
          © 2025-2026{" "}
          <NavLink to="/">
            Redux
          </NavLink>
          . All Rights Reserved.
        </span>


      </div>

    </footer>
  );
}
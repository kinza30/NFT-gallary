import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="app-wrap">
      <header className="header">
        <Link to="/gallery" className="brand">
          NFT Gallery
        </Link>
        <nav className="nav">
          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Gallery
          </NavLink>
        </nav>
      </header>

      <main className="container">{children}</main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} NFT Gallery — Demo</p>
      </footer>
    </div>
  );
}

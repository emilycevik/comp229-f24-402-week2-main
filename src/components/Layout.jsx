import { NavLink } from "react-router-dom";
import logo from "../assets/logo.jpg";

export default function Layout() {
  return (
    <header className="navbar">
      <div className="brand">
        <img src={logo} alt="Logo" className="logo" />
        <span className="brand-name">Emine Cevik</span>
      </div>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/education">Education</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  );
}

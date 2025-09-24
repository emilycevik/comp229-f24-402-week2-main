// src/components/Home.jsx
import { Link, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();
  const flashMessage = location.state?.flashMessage;

  return (
    <>
      <h1>Welcome to My Portfolio</h1>
      <p>Hello, I’m <strong>Emine Sumeyye Cevik</strong>, a Software Engineering Technology student at Centennial College.</p>

      {flashMessage && (
        <div className="flash-message">{flashMessage}</div>
      )}

      <p className="mission">
        <strong>Mission Statement:</strong> My mission is to design and develop
        software that is practical, user-friendly, and impactful — solutions that
        improve everyday life while strengthening my skills as a developer.
      </p>

      <div className="home-buttons">
        <Link to="/about">
          <button>Learn More About Me</button>
        </Link>
        <Link to="/projects">
          <button>View My Projects</button>
        </Link>
      </div>
    </>
  );
}

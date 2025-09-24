import headshot from "../assets/headshot.jpg"; // ✅ Your photo
import resume from "../assets/resume.pdf";     // ✅ Resume file

// About page: shows name, headshot, description, and resume link
export default function About() {
  return (
    <>
      <h1>About Me</h1>

      <div className="about-container">
        <img
          src={headshot}
          alt="Headshot of Emine Sumeyye Cevik"
          className="about-photo"
        />

        <div className="about-text">
          <p>
            <strong>Name:</strong> Emine Sumeyye Cevik
          </p>
          <p>
            I am a Software Engineering Technology student at Centennial College
            with a passion for web development and building practical software
            solutions. I enjoy learning modern frameworks, creating clean and
            accessible interfaces, and collaborating on projects that have real-world impact.
          </p>
          <p>
            <a href={resume} target="_blank" rel="noopener noreferrer">
              View My Resume (PDF)
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

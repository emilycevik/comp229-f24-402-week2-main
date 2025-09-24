import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

export default function Projects() {
  const projects = [
    {
      title: "Sleeping Disorders Project",
      image: project1,
      role: "Research & Presentation",
      outcome:
        "Developed a detailed project on sleeping disorders, focusing on causes, symptoms, and possible solutions. I handled the research and presentation part.",
    },
    {
      title: "Summer Picnic Flyer",
      image: project2,
      role: "Graphic Designer",
      outcome:
        "Created a flyer for a summer picnic event. Designed the layout, selected colors, and added visuals to make it attractive and clear for the audience.",
    },
    {
      title: "Personal Vision Board",
      image: project3,
      role: "Creator",
      outcome:
        "Designed a vision board that reflects my personal and professional goals. Combined images and text to stay inspired and motivated.",
    },
  ];

  return (
    <>
      <h1>Projects</h1>
      <p>Here are some of my highlighted projects:</p>

      <div className="projects-grid">
        {projects.map((proj, index) => (
          <div className="project-card" key={index}>
            <img src={proj.image} alt={proj.title} className="project-image" />
            <h3>{proj.title}</h3>
            <p>
              <strong>Role:</strong> {proj.role}
            </p>
            <p>{proj.outcome}</p>
          </div>
        ))}
      </div>
    </>
  );
}

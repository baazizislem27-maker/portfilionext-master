const projects = [
  {
    title: "E-Commerce Website",
    description:
      "Modern online store with responsive UI and payment integration.",
  },

  {
    title: "Task Manager App",
    description:
      "Productivity application for managing daily tasks and projects.",
  },

  {
    title: "Portfolio Website",
    description:
      "Elegant personal portfolio with modern animations and design.",
  },

  {
    title: "Weather App",
    description:
      "Real-time weather application using external APIs.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="projects-page">

      <section className="projects-header">

        <p className="subtitle">
          MY WORK
        </p>

        <h1>
          Featured <span>Projects</span>
        </h1>

        <p className="projects-text">
          Here are some projects I designed and developed
          using modern web technologies.
        </p>

      </section>

      <section className="projects-grid">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <div className="project-image"></div>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <button>
              View Project
            </button>

          </div>
        ))}

      </section>

    </main>
  );
}
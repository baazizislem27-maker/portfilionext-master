export default function Home() {
  return (
    <main className="hero">

      <section className="hero-content">

        <p className="subtitle">
          FULL STACK DEVELOPER
        </p>

        <h1>
          Hi, I'm <span>Aicha</span> ✨
        </h1>

        <p className="description">
          I create elegant, modern and responsive
          web applications with beautiful user
          experiences and clean design.
        </p>

        <div className="buttons">
          <button>View Projects</button>

          <button className="secondary">
            Contact Me
          </button>
        </div>

      </section>

      <section className="hero-image">

        <div className="circle"></div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
          alt="girl"
        />

      </section>

    </main>
  );
}
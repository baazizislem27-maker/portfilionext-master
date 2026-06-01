export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-container">

        <div className="about-image">
          <div className="image-circle"></div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/4140/4140047.png"
            alt="profile"
          />
        </div>

        <div className="about-content">

          <p className="subtitle">
            ABOUT ME
          </p>

          <h1>
            Passionate About
            <span> Information Systems & Web Development</span>
          </h1>

          <p className="about-text">
            I'm Islem Baaziz, a student in Information Systems Management
            at ISG, passionate about web development and digital innovation.
          </p>

          <p className="about-text">
            I enjoy creating modern and user-friendly applications,
            learning new technologies, and developing solutions that
            help businesses grow and improve their performance.
          </p>

          <div className="about-info">

            <div className="info-card">
              <h2>3+</h2>
              <p>Years of Study</p>
            </div>

            <div className="info-card">
              <h2>10+</h2>
              <p>Academic Projects</p>
            </div>

            <div className="info-card">
              <h2>100%</h2>
              <p>Motivation</p>
            </div>

          </div>

        </div>

      </section>
    </main>
  );
}
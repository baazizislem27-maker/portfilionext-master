export default function ContactPage() {
  return (
    <main className="contact-page">

      <section className="contact-container">

        <div className="contact-text">

          <p className="subtitle">
            CONTACT
          </p>

          <h1>
            Let's Work <span>Together</span>
          </h1>

          <p className="contact-description">
            Feel free to contact me for projects,
            collaborations or opportunities.
          </p>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Your Message"
            rows={6}
          ></textarea>

          <button type="submit">
            Send Message ✨
          </button>

        </form>

      </section>

    </main>
  );
}
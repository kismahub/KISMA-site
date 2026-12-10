import './App.css'
const projects = [
  {
    number: '01',
    name: 'KISMA',
    description: 'An open vision. Endless possibilities. A future without boundaries.',
    path: '#about',
  },
];
function App() {
  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#home">
          KISMA<span>.</span>/
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#ecosystem">Our Ecosystem</a>
        </nav>

        <a className="nav-contact" href="#contact">
          Get in touch <span>↗</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot"></span>
            INDEPENDENT VISION. CONNECTED FUTURE.
          </div>

          <h1>
            Beyond
            <br />
            boundaries<span className="blue-dot">.</span>
          </h1>

          <p className="hero-description">
            One vision. Multiple possibilities.
            <br />
            Discover the world of KISMA.
          </p>

          <a className="primary-button" href="#ecosystem">
            Explore KISMA <span>↗</span>
          </a>
        </div>

        <div className="hero-side">
          <span className="side-line"></span>
          <span>VISION / INNOVATION / FUTURE</span>
        </div>

        <div className="hero-index">01 — 04</div>
      </section>

      <section className="manifesto" id="about">
        <div className="section-label">THE KISMA VISION</div>

        <div className="manifesto-content">
          <h2>
            Creating possibilities.
            <br />
            Shaping the future.
          </h2>

          <p>
          KISMA is an independent vision built around ideas, innovation,
and possibilities. It remains open to new directions, projects,
and opportunities as the future unfolds.
          </p>
        </div>

        <div className="official-tagline">
          <p>✦ Beyond boundaries.</p>
          <p>🚀 Creating possibilities.</p>
          <p>🌐 Shaping the future.</p>
        </div>
      </section>

      <section className="ecosystem" id="ecosystem">
        <div className="ecosystem-heading">
          <div>
            <div className="section-label">EXPLORE OUR WORLD</div>
            <h2>
              One vision. <span>Endless possibilities.</span>
            </h2>
          </div>

          <p>An open vision, evolving beyond boundaries and creating new possibilities.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <a
              className="project-card"
              href={project.path}
              key={project.number}
            >
              <div className="project-top">
                <span>{project.number} KISMA</span>
                <span className="project-arrow">↗</span>
              </div>

              <div className="project-bottom">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

<section className="closing" id="contact">
  <div className="section-label">GET IN TOUCH</div>

  <h2>
    Have an idea?
    <br />
    Let's create <span>possibilities.</span>
  </h2>

  <p>
    For inquiries, collaborations, and new opportunities,
    reach out to KISMA.
  </p>

  <a href="mailto:Kismahub@gmail.com" className="primary-button">
    CONTACT KISMA ↗
  </a>
</section>

<footer className="footer">
  <a className="brand" href="#home">
    KISMA<span>.</span>
  </a>

  <p>© 2026 KISMA. All rights reserved.</p>

  <div className="footer-tagline">
    Beyond boundaries.
  </div>
</footer>
    </main>
  )
}

export default App
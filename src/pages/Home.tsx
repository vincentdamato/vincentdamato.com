import { useEffect } from "react";
import { Link } from "react-router-dom";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/600.css";
import { ABOUT, BOOKING_URL, EMAIL, GITHUB, HOME, LINKEDIN } from "@/site/content";
import "./home.css";

const BOOK_HREF = BOOKING_URL || `mailto:${EMAIL}?subject=${encodeURIComponent("Intro call")}`;

// content.ts marks emphasis with *asterisks* for the office panels; render it as bold here.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

const Home = () => {
  useEffect(() => {
    document.title = "Vincent Damato · Investment accountant in Milwaukee";
  }, []);

  return (
    <div className="home">
      <header className="home-nav">
        <a className="home-mark" href="#top">Vincent Damato</a>
        <nav aria-label="Main">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <Link to="/explore">The office</Link>
          <a className="home-btn home-btn-small" href={BOOK_HREF}>Book a call</a>
        </nav>
      </header>

      <main id="top">
        <section className="home-hero">
          <p className="home-eyebrow">{HOME.role}</p>
          <h1>{HOME.headline}</h1>
          <p className="home-lede">{HOME.lede}</p>
          <div className="home-actions">
            <a className="home-btn" href={BOOK_HREF}>Book a call</a>
            <a className="home-btn home-btn-ghost" href="#services">See services</a>
          </div>
        </section>

        <section id="services" className="home-section">
          <h2>Services</h2>
          <div className="home-cards">
            {HOME.services.map((s) => (
              <article key={s.name} className="home-card">
                <h3>{s.name}</h3>
                <p className="home-card-line">{s.line}</p>
                <p>{s.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-section home-proof" aria-labelledby="proof-title">
          <h2 id="proof-title">Why work with me</h2>
          <dl>
            {HOME.proof.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="home-section" aria-labelledby="steps-title">
          <h2 id="steps-title">How it works</h2>
          <ol className="home-steps">
            {HOME.steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="home-section home-about">
          <h2>About me</h2>
          {ABOUT.map((p) => (
            <p key={p}>
              <Rich text={p} />
            </p>
          ))}
        </section>

        <section className="home-explore">
          <div>
            <h2>Want the long version?</h2>
            <p>
              Step into my 3D office. There's a working markets terminal, the projects I've built and a few things I'm
              into outside of work.
            </p>
          </div>
          <Link className="home-btn home-btn-light" to="/explore">Explore the office</Link>
        </section>

        <section id="contact" className="home-section home-contact">
          <h2>Let's talk</h2>
          <p>Tell me about the process or report that's taking up your team's time.</p>
          <div className="home-actions">
            <a className="home-btn" href={BOOK_HREF}>Book a call</a>
            <a className="home-btn home-btn-ghost" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <span>© {new Date().getFullYear()} Vincent Damato</span>
        <span>
          <a href={LINKEDIN}>LinkedIn</a>
          <a href={GITHUB}>GitHub</a>
          <Link to="/explore">The office</Link>
        </span>
      </footer>
    </div>
  );
};

export default Home;

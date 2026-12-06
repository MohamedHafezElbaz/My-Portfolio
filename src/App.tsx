import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";
import { CustomCursor } from "./components/CustomCursor";
import { HeroPortrait } from "./components/HeroPortrait";
import { MotionLink } from "./components/MotionLink";
import { ProjectCard } from "./components/ProjectCard";
import { Section } from "./components/Section";
import { content, navigationIds, type Language } from "./data/content";
import { useMotionEffects } from "./hooks/useMotionEffects";

const LANGUAGE_STORAGE_KEY = "portfolio-language";

function getInitialLanguage(): Language {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "ar"
      ? "ar"
      : "en";
  } catch {
    return "en";
  }
}

function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const copy = content[language];
  const isArabic = language === "ar";
  useMotionEffects(language);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = copy.pageTitle;

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    description?.setAttribute("content", copy.metaDescription);

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // The language switch still works for this visit when storage is unavailable.
    }
  }, [copy.metaDescription, copy.pageTitle, isArabic, language]);

  function toggleLanguage() {
    setLanguage((current) => (current === "en" ? "ar" : "en"));
  }

  return (
    <div className="site-root min-h-screen bg-night text-platinum">
      {!reducedMotion && (
        <ReactLenis
          root
          options={{
            lerp: 0.09,
            smoothWheel: true,
            syncTouch: false,
            anchors: true,
          }}
        />
      )}
      <CustomCursor language={language} />
      <a href="#main-content" className="skip-link">
        {isArabic ? "انتقل إلى المحتوى" : "Skip to content"}
      </a>

      <header className="site-header">
        <div className="site-container header-inner">
          <a
            href="#home"
            className="brand"
            aria-label={
              isArabic
                ? "محمد حافظ الباز، إلى الرئيسية"
                : "Mohamed Hafez Elbaz, home"
            }
          >
            <span className="brand-mark" aria-hidden="true">
              M
            </span>
            <span>Mohamed Hafez Elbaz</span>
          </a>

          <nav
            aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
            className="main-nav"
          >
            <ul>
              {navigationIds.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} aria-label={copy.nav[id]}>
                    <span className="nav-label-window" aria-hidden="true">
                      <span className="nav-label-text">{copy.nav[id]}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              isArabic
                ? "Switch language to English"
                : "تغيير اللغة إلى العربية"
            }
            className="language-toggle"
          >
            {copy.languageButton}
          </button>
        </div>
      </header>

      <main id="main-content">
        <section
          id="home"
          aria-labelledby="hero-title"
          className="hero-section"
        >
          <div className="site-container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-hero-enter="1">
                <span className="eyebrow-line" />
                {copy.hero.eyebrow}
              </p>
              <h1
                id="hero-title"
                key={copy.hero.title}
                className="hero-title"
                data-hero-enter="2"
              >
                {copy.hero.title}
              </h1>
              <p className="hero-role" data-hero-enter="3">
                {copy.hero.role}
              </p>
              <p
                className="hero-intro"
                key={copy.hero.intro}
                data-hero-enter="4"
                data-motion-text
              >
                {copy.hero.intro}
              </p>
              <div className="hero-actions">
                <MotionLink
                  href="#projects"
                  label={copy.hero.projects}
                  className="button--primary"
                  icon="↗"
                  heroEnter="5"
                />
                <MotionLink
                  href="#contact"
                  label={copy.hero.contact}
                  className="button--secondary"
                  heroEnter="6"
                />
              </div>
              <p className="availability" data-hero-enter="7">
                <span aria-hidden="true" />
                {copy.hero.availability}
              </p>
            </div>

            <HeroPortrait alt={copy.hero.portraitAlt} role={copy.hero.role} />
          </div>
        </section>

        <Section
          id="about"
          index="01"
          title={copy.about.title}
          intro={copy.about.intro}
        >
          <div className="about-grid">
            <p className="about-focus" key={copy.about.focus} data-motion-text>
              {copy.about.focus}
            </p>
            <div className="education-card" data-reveal>
              <span className="detail-label">{copy.about.educationLabel}</span>
              <p>{copy.about.education}</p>
              <span className="education-rule" aria-hidden="true" />
            </div>
          </div>
        </Section>

        <Section id="skills" index="02" title={copy.skills.title}>
          <div className="skills-grid" data-card-group="skills">
            {copy.skills.groups.map((group, index) => (
              <article
                className="skill-group"
                key={group.title}
                data-motion-card
              >
                <div className="skill-card-motion">
                  <span className="skill-group-index">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="projects"
          index="03"
          title={copy.projects.title}
          intro={copy.projects.intro}
          className="projects-section"
        >
          <div className="projects-grid" data-card-group="projects">
            {copy.projects.items.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                projectIndex={index + 1}
                featured={index === 0}
                liveDemoLabel={copy.projects.liveDemo}
                sourceCodeLabel={copy.projects.sourceCode}
                technologiesLabel={copy.projects.technologiesLabel}
              />
            ))}
          </div>
        </Section>

        <Section
          id="services"
          index="04"
          title={copy.services.title}
          intro={copy.services.intro}
        >
          <ul className="services-grid" data-card-group="services">
            {copy.services.items.map((service, index) => (
              <li className="service-card" key={service} data-motion-card>
                <div className="service-card-motion">
                  <span className="service-index">0{index + 1}</span>
                  <span>{service}</span>
                  <span aria-hidden="true" className="service-arrow">
                    ↗
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section
          id="contact"
          index="05"
          title={copy.contact.title}
          className="contact-section"
        >
          <div className="contact-panel">
            <div className="contact-message">
              <p className="eyebrow">
                <span className="eyebrow-line" />
                {copy.contact.kicker}
              </p>
              <h3 key={copy.contact.headline} data-motion-text>
                {copy.contact.headline}
              </h3>
              <p key={copy.contact.intro} data-motion-text>
                {copy.contact.intro}
              </p>
              <MotionLink
                href="mailto:mohamedhafezelbaz@gmail.com"
                label={copy.contact.email}
                className="button--light"
                icon="↗"
              />
            </div>
            <ul className="contact-links">
              <li>
                <a
                  href="https://www.linkedin.com/in/mohamed-hafez-a36755413/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.contact.linkedin}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/MohamedHafezElbaz"
                  target="_blank"
                  rel="noreferrer"
                >
                  {copy.contact.github}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </Section>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <p>
            © {new Date().getFullYear()} Mohamed Hafez Elbaz{" "}
            <span>{copy.footer.note}</span>
          </p>
          <nav aria-label={copy.footer.navigation}>
            <ul>
              {[
                ["projects", copy.nav.projects],
                ["about", copy.nav.about],
                ["contact", copy.nav.contact],
              ].map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;

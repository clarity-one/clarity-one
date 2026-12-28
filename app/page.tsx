import Image from "next/image";
import Nav from "./components/Nav";
import { Arrow, Brand, sections } from "./components/Brand";
import ContactForm from "./components/ContactForm";

const services = [
  {
    title: "Web applications",
    description: "From customer portals to SaaS products, we build web apps around the way your users work.",
    icon: "M4 4h16v16H4zM4 9h16M10 9v11",
  },
  {
    title: "Websites",
    description: "Fast, accessible marketing sites and landing pages that explain your product and help people take the next step.",
    icon: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM2 12h20M12 2c6 5 6 15 0 20-6-5-6-15 0-20Z",
  },
  {
    title: "Mobile apps",
    description: "We design and build iOS and Android apps that put your service in customers’ hands.",
    icon: "M8 2h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3V5q0-3 3-3ZM10 18h4",
  },
  {
    title: "Internal tools",
    description: "Dashboards, admin tools, and automated workflows that replace spreadsheets and repetitive tasks.",
    icon: "M3 3h7v10H3zM14 3h7v6h-7zM3 17h7v4H3zM14 13h7v8h-7z",
  },
  {
    title: "Systems & integrations",
    description: "Custom APIs and third-party integrations that keep data in sync across the tools your team already uses.",
    icon: "M8 3H3v5h5zM21 3h-5v5h5zM9.5 16h5v5h-5zM5.5 8v4h13V8M12 12v4",
  },
  {
    title: "Modernization & support",
    description: "We update aging software, fix performance issues, and look after your product after launch.",
    icon: "M21 10a9 9 0 0 0-16-4L3 9m0-6v6h6m-6 5a9 9 0 0 0 16 4l2-3m0 6v-6h-6",
  },
];

const projects = [
  {
    src: "/01-2.webp",
    title: "BiteBeam",
    category: "Food intelligence",
    summary: "A mobile app that scans meals, tracks dishes, and makes nutrition data easy to understand.",
  },
  {
    src: "/jackie.png",
    title: "Jackie",
    category: "Logistics",
    summary: "An on-demand platform for booking rides, dispatching drivers, and tracking deliveries.",
  },
  {
    src: "/01-3.webp",
    title: "Currency Watch",
    category: "Fintech",
    summary: "A mobile exchange-rate tracker that lets people compare rates across banks at a glance.",
  },
  {
    src: "/01.webp",
    title: "PhotoMe",
    category: "AI photography",
    summary: "A website and mobile onboarding experience for an AI photo enhancement app.",
  },
];

const processSteps = [
  ["Discovery", "We meet the people who will use the product and agree on the problem to solve."],
  ["Scoping", "Together we decide what goes into the first release and set milestones for delivery."],
  ["Build", "Our designers and engineers share working software with you early so feedback shapes each release."],
  ["Support", "We monitor performance, resolve issues, and keep improving the product after launch."],
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section id="home" className="hero">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <a className="availability" href="#contact">Available for new projects</a>
              <h1>Software built<br />with <span>clarity.</span></h1>
              <p>
                We design and build web apps, mobile apps, and internal tools for growing businesses.
              </p>
              <div className="actions">
                <a href="#contact" className="button dark">Start a project <Arrow /></a>
                <a href="#services" className="button light">Explore services <Arrow /></a>
              </div>
            </div>
            <div className="sky">
              <Image src="/clarity-sky.webp" alt="" width={1774} height={887} unoptimized preload />
            </div>
            <div className="hero-bottom">
              <dl className="stats">
                <div><dt>Projects delivered</dt><dd>50+</dd></div>
                <div><dt>Clients</dt><dd>30+</dd></div>
                <div><dt>Years in practice</dt><dd>5+</dd></div>
              </dl>
              <a className="featured" href="#work">
                <div className="featured-image">
                  <Image src={projects[0].src} alt="" fill sizes="104px" />
                </div>
                <div>Featured work<strong>{projects[0].title}</strong></div>
                <span><Arrow /></span>
              </a>
            </div>
          </div>
        </section>

        <section className="wrap section" id="services">
          <div className="heading">
            <div>
              <span className="eyebrow">Services</span>
              <h2>What we build</h2>
            </div>
            <a href="#contact" className="text-link">Discuss a project <Arrow /></a>
          </div>
          <div className="services">
            {services.map(({ title, description, icon }) => (
              <a key={title} href="#contact" className="service" aria-label={`Discuss ${title}`}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <Arrow />
                <h3>{title}</h3>
                <p>{description}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="work" className="section">
          <div className="wrap">
            <div className="heading">
              <div>
                <span className="eyebrow">Portfolio</span>
                <h2>Selected work</h2>
              </div>
              <a href="#contact" className="text-link">Discuss a similar project <Arrow /></a>
            </div>
            <div className="projects">
              {projects.map(({ src, category, title, summary }) => (
                <article key={title}>
                  <div className="project-image">
                    <Image src={src} alt={`${title} project preview`} fill sizes="(min-width: 760px) 45vw, 90vw" />
                  </div>
                  <div className="project-heading">
                    <h3>{title}</h3>
                    <span>{category}</span>
                  </div>
                  <p>{summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section split" id="about">
          <div>
            <span className="eyebrow">About the studio</span>
            <h2>Our approach</h2>
            <p>
              Clarity One Studios is a software development studio based in Jamaica.
              We work directly with founders and teams who need experienced designers
              and engineers from the first sketch through launch and beyond.
            </p>
            <a className="text-link" href="#contact">Talk through your project <Arrow /></a>
          </div>
          <ol className="process">
            {processSteps.map(([title, description], index) => (
              <li key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="section">
          <div className="wrap split">
            <div>
              <span className="eyebrow">Contact</span>
              <h2>Let’s talk.</h2>
              <p>Tell us about your project and what you’d like to achieve. We’ll reply within 48 hours.</p>
              <a className="text-link" href="mailto:contact@clarityone.dev">contact@clarityone.dev <Arrow /></a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="wrap">
        <div>
          <Brand />
          <nav aria-label="Footer">
            {sections.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
            ))}
          </nav>
          <a href="mailto:contact@clarityone.dev">contact@clarityone.dev</a>
        </div>
        <div>
          <span>© {new Date().getFullYear()} Clarity One Studios. All rights reserved.</span>
          <span>Jamaica · Est. 2026</span>
        </div>
      </footer>
    </>
  );
}

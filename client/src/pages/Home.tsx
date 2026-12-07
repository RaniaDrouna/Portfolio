import { useEffect, useState, type CSSProperties } from "react";

type Project = {
  number: string;
  name: string;
  eyebrow: string;
  question: string;
  system: string;
  architecture: string[];
  decisions: string;
  stack: string[];
  status: string;
  type: string;
  repo: string;
  repoLabel: string;
};

const githubBase = "https://github.com/RaniaDrouna";

const projects: Project[] = [
  {
    number: "01",
    name: "ENTROPY",
    eyebrow: "Multi-agent data analysis system",
    question: "What happens when data analysis becomes a pipeline of specialized agents instead of one script?",
    system:
      "A four-agent pipeline turns a raw CSV into a statistical report with visualizations and no manual analysis required.",
    architecture: [
      "DATASET",
      "  |",
      "PREPROCESSOR   cleans headers, drops empty rows",
      "  |",
      "DATA ENGINEER  profiles data, imputes nulls",
      "  |",
      "ANALYST        correlations, regression, charts",
      "  |",
      "REPORT WRITER  synthesizes markdown findings",
      "  |",
      "OUTPUT",
    ],
    decisions:
      "The statistical core stays deterministic. Correlation, regression, and outlier detection never need an LLM. Optional narrative insight is layered on top through Ollama, Groq, or OpenRouter. State persists to a local JSON file, keeping the system easy to run and inspect end to end.",
    stack: [
      "REACT 19",
      "VITE",
      "TYPESCRIPT",
      "TAILWIND",
      "HONO",
      "TRPC",
      "NODE.JS",
      "PYTHON",
      "PANDAS",
      "NUMPY",
      "MATPLOTLIB",
      "SCIKIT-LEARN",
    ],
    status: "COMPLETED",
    type: "EXPERIMENTAL SYSTEM",
    repo: `${githubBase}/Entropy`,
    repoLabel: "github / entropy",
  },
  {
    number: "02",
    name: "LEARNFIRST",
    eyebrow: "Startup validation engine",
    question: "Can a startup's viability be scored with the same rigor as a regression, while leaving room for a qualitative second opinion?",
    system:
      "An interactive wizard scores a founder profile against hard constraints, then generates a marketing and branding roadmap as Markdown and PDF.",
    architecture: [
      "FOUNDER INPUT   wizard",
      "  |",
      "ENGINE.PY       deterministic scoring",
      "  |",
      "HF_AGENTS.PY    AI second opinion",
      "  |              local fallback",
      "REPORT_GENERATOR Markdown + PDF",
    ],
    decisions:
      "The scoring logic is self-contained in engine.py. AI is used only for qualitative risk analysis and roadmap language, with a local fallback when tokens are unavailable. The production path includes Docker Compose and Nginx rather than stopping at a local-only demo.",
    stack: [
      "REACT 19",
      "TYPESCRIPT",
      "VITE 7",
      "TAILWIND",
      "PYTHON 3.11",
      "FLASK",
      "NUMPY",
      "FPDF2",
      "HUGGING FACE",
      "DEEPSEEK",
      "DOCKER COMPOSE",
      "NGINX",
    ],
    status: "COMPLETED",
    type: "PRODUCT / VALIDATION TOOL",
    repo: `${githubBase}/hackiwha`,
    repoLabel: "github / hackiwha",
  },
  {
    number: "03",
    name: "ANPDP ASSISTANT",
    eyebrow: "Bilingual deterministic compliance system",
    question: "In a legal and regulatory domain, how do you build a chatbot that must never hallucinate?",
    system:
      "A bilingual French and Arabic assistant answers questions about Algeria's data-protection law 18-07. It was built during an internship for the actual institution, with real users and deployment constraints.",
    architecture: [
      "USER QUERY       FR / AR",
      "  |",
      "NORMALIZATION    keyword normalization",
      "  |",
      "MATCHER          deterministic scoring",
      "  |                26 FR / AR entries",
      "RESPONSE         API or local fallback",
    ],
    decisions:
      "LLM randomness was deliberately excluded. In a legal context, consistent and auditable answers matter more than fluency. Two integration paths support the host site, an iframe and a standalone embed script, while a local fallback keeps the widget functional when the API is unreachable.",
    stack: ["REACT 18", "VITE", "TAILWIND", "FASTAPI", "PYTHON", "CUSTOM NLP MATCHER"],
    status: "DEPLOYED / INTERNSHIP",
    type: "INSTITUTIONAL SYSTEM",
    repo: `${githubBase}/ANPDP-Virtual-Assistant`,
    repoLabel: "github / anpdp assistant",
  },
  {
    number: "04",
    name: "DNA SPLICE CLASSIFIER",
    eyebrow: "Applied ML web application",
    question: "Can a real bioinformatics classification task stay usable even when its own model is not running?",
    system:
      "The application classifies DNA sequences as Exon-Intron, Intron-Exon, or Neither with a trained scikit-learn model and a heuristic demo mode when no backend is available.",
    architecture: [
      "DNA SEQUENCE INPUT",
      "        |",
      "  +-----+-----+",
      "  |           |",
      "BACKEND     NO BACKEND",
      "FastAPI     client heuristic",
      "model       demo mode",
      "  +-----+-----+",
      "        |",
      "CLASSIFICATION + CONFIDENCE",
    ],
    decisions:
      "The demo mode is a deliberate degrade-gracefully path. The app stays usable with zero backend running. Model artifacts, API layer, and frontend remain separated so a trained model can be swapped without changing the interface.",
    stack: [
      "REACT 19",
      "VITE",
      "TAILWIND",
      "FRAMER MOTION",
      "RECHARTS",
      "FASTAPI",
      "SCIKIT-LEARN",
    ],
    status: "COMPLETED",
    type: "APPLIED ML",
    repo: `${githubBase}/Splice`,
    repoLabel: "github / splice",
  },
  {
    number: "05",
    name: "POLARIS",
    eyebrow: "Scientific visualization instrument",
    question: "What does an antenna radiation pattern look like from every angle, and how do you compare several at once?",
    system:
      "A desktop application visualizes antenna radiation patterns as interactive 2D polar plots and 3D surfaces for scientists, engineers, and students.",
    architecture: [
      "ANTENNA DATA FILES  .txt",
      "  |",
      "PYTHON              numpy, scipy, matplotlib",
      "  |",
      "EEL BRIDGE          Python to Electron UI",
      "  |",
      "2D POLAR PLOT  /  3D SURFACE PLOT",
      "  |",
      "EXPORT              PNG / JPEG",
    ],
    decisions:
      "The offline, file-based workflow made a desktop app a better fit than a hosted browser tool. The interface supports repeated analysis with multi-file loading, comparison, offset adjustment, themes, and keyboard shortcuts rather than acting as a one-off plotting script.",
    stack: ["ELECTRON", "PYTHON", "EEL", "NUMPY", "MATPLOTLIB", "SCIPY"],
    status: "IN PROGRESS",
    type: "SCIENTIFIC COMPUTING",
    repo: `${githubBase}/POLARIS-A-Graph-Visualization-Lab-`,
    repoLabel: "github / polaris",
  },
];

function NeuronRail() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const rotation = `${(scrollProgress * 7 - 3.5).toFixed(2)}deg`;
  const progress = `${(scrollProgress * 100).toFixed(1)}%`;

  return (
    <aside
      className="neuron-rail"
      aria-label="Scroll progress, illustrated neuron"
      style={
        {
          "--neuron-rotation": rotation,
          "--neuron-progress": progress,
        } as CSSProperties
      }
    >
      <div className="neuron-meta mono">SCROLL / {String(Math.round(scrollProgress * 100)).padStart(2, "0")} %</div>
      <div className="neuron-canvas">
        <div className="neuron-progress" />
        <svg className="neuron-svg" viewBox="0 0 260 900" role="img" aria-label="A branching neuron line drawing">
          <g className="neuron-lines">
            <path d="M130 86 C113 112 114 151 126 185 C139 220 130 249 128 284 C125 347 136 387 129 431 C121 486 139 536 128 594 C118 652 139 700 132 755 C128 792 115 815 98 842" />
            <path d="M130 93 C99 74 70 67 40 42" />
            <path d="M130 98 C153 79 183 64 217 32" />
            <path d="M121 119 C98 111 73 107 55 90" />
            <path d="M141 119 C160 104 181 93 199 72" />
            <path d="M128 286 C105 308 92 332 81 360" />
            <path d="M131 291 C152 311 171 334 180 360" />
            <path d="M126 594 C104 615 86 638 76 665" />
            <path d="M132 594 C153 617 170 640 185 667" />
            <path d="M98 842 C77 854 58 866 40 887" />
            <path d="M99 842 C103 865 100 884 90 899" />
            <path d="M99 842 C118 860 133 878 139 897" />
          </g>
          <g className="neuron-nodes">
            <circle cx="40" cy="42" r="4" />
            <circle cx="217" cy="32" r="4" />
            <circle cx="55" cy="90" r="3" />
            <circle cx="199" cy="72" r="3" />
            <circle cx="81" cy="360" r="3" />
            <circle cx="180" cy="360" r="3" />
            <circle cx="76" cy="665" r="3" />
            <circle cx="185" cy="667" r="3" />
            <circle cx="40" cy="887" r="4" />
            <circle cx="90" cy="899" r="4" />
            <circle cx="139" cy="897" r="4" />
          </g>
        </svg>
        <div className="neuron-caption mono">STRUCTURAL MOTIF / 01</div>
      </div>
    </aside>
  );
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-label">
      <span className="mono section-number">{number}</span>
      <span className="section-title">{title}</span>
    </div>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="project-entry" id={project.name.toLowerCase().replaceAll(" ", "-")}>
      <div className="project-heading">
        <div>
          <p className="mono project-index">{project.number} / {project.status}</p>
          <h3>{project.name}</h3>
          <p className="project-eyebrow">{project.eyebrow}</p>
        </div>
        <a className="project-link mono" href={project.repo} target="_blank" rel="noreferrer">
          {project.repoLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="project-grid">
        <div className="project-copy">
          <p className="label mono">FRAMING QUESTION</p>
          <p className="question">{project.question}</p>
          <p className="label mono">SYSTEM</p>
          <p>{project.system}</p>
        </div>
        <div className="project-figure">
          <p className="label mono">ARCHITECTURE / FIG. {project.number}</p>
          <pre>{project.architecture.join("\n")}</pre>
          <p className="figure-caption mono">FIG. {project.number} / SYSTEM PATH, REDUCED</p>
        </div>
      </div>

      <div className="project-grid project-grid-lower">
        <div className="project-copy">
          <p className="label mono">DECISIONS</p>
          <p>{project.decisions}</p>
        </div>
        <div className="project-copy">
          <p className="label mono">STACK</p>
          <div className="tag-list">
            {project.stack.map((tag) => <span className="tag mono" key={tag}>{tag}</span>)}
          </div>
          <div className="project-meta mono">
            <span>TYPE / {project.type}</span>
            <span>STATUS / {project.status}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="site-shell">
      <NeuronRail />
      <main className="site-content">
        <header className="topbar">
          <a className="wordmark" href="#top">RD<span className="accent">.</span></a>
          <div className="topbar-meta mono">
            <span>ALGIERS / CET</span>
            <span>PORTFOLIO / 2026</span>
          </div>
        </header>

        <section className="hero" id="top">
          <div className="hero-topline">
            <p className="mono">RANIA DROUNA</p>
            <p className="mono">INDEX / 00</p>
          </div>
          <div className="hero-body">
            <div className="hero-copy">
              <p className="hero-kicker mono">SOFTWARE ENGINEERING / ARTIFICIAL INTELLIGENCE</p>
              <h1>My work in software & AI<br /><span>A selection of projects & explorations</span></h1>
              <p className="hero-lede">I build software for exploring, automating, and making sense of data. Still a student, developing my skills through projects and experimentation</p>
              <div className="hero-tags mono">
                <span>PYTHON</span>
                <span>AI / ML</span>
                <span>REACT</span>
                <span>FULL-STACK</span>
              </div>
              <nav className="hero-nav mono" aria-label="Primary navigation">
                <a href="#work">[ WORK ]</a>
                <a href="#about">[ ABOUT ]</a>
                <a href="#contact">[ CONTACT ]</a>
                <a href={githubBase} target="_blank" rel="noreferrer">[ GITHUB ↗ ]</a>
              </nav>
            </div>
            <div className="hero-note mono">
              <span className="status-dot" />
              <span>OPEN TO REMOTE<br />INTERNSHIPS / ROLES</span>
            </div>
          </div>
          <div className="hero-footer mono">
            <span>SCROLL TO TRACE THE SYSTEM</span>
            <span className="scroll-mark">↓</span>
          </div>
        </section>

        <section className="work-section" id="work">
          <SectionLabel number="01" title="SELECTED WORK" />
          <div className="work-intro">
            <p>I build and experiment with small systems that combine software, data, and machine learning. I like picking up unfamiliar concepts through projects and seeing how they fit with ideas from other areas.</p>
            <p className="mono work-count">05 SYSTEMS / 04 COMPLETE / 01 IN PROGRESS</p>
          </div>
          <div className="project-index-list">
            {projects.map((project) => (
              <a className="project-index-row" href={`#${project.name.toLowerCase().replaceAll(" ", "-")}`} key={project.number}>
                <span className="mono">{project.number}</span>
                <span className="project-index-name">{project.name}</span>
                <span className="project-index-type">{project.type}</span>
                <span className="mono row-arrow">↘</span>
              </a>
            ))}
          </div>
          <div className="project-details">
            {projects.map((project) => <ProjectEntry project={project} key={project.number} />)}
          </div>
        </section>

        <section className="about-section" id="about">
          <SectionLabel number="02" title="ABOUT / METHOD" />
          <div className="about-grid">
            <div className="about-statement">
              <p className="about-lead">Most of my work ends up crossing a few layers of the stack.</p>
              <p>I work across React and TypeScript frontends, Python backends, and the ML or AI layer connecting them. I learn by building for real constraints: a deterministic compliance assistant deployed for an actual data-protection authority, a validation engine that does not depend on one API staying online, and a multi-agent pipeline that turns raw data into a finished report.</p>
              <p>Looking for a remote role where I can keep building real systems and learn from people who will tell me when I am wrong.</p>
            </div>
            <div className="skills-column">
              <p className="label mono">SKILLS / CURRENT INDEX</p>
              <div className="skills-list mono">
                <div><span>LANGUAGES</span><strong>PYTHON · TYPESCRIPT · JAVASCRIPT</strong></div>
                <div><span>FRONTEND</span><strong>REACT · VITE · TAILWIND CSS · FRAMER MOTION</strong></div>
                <div><span>BACKEND</span><strong>FASTAPI · FLASK · HONO · TRPC · NODE.JS</strong></div>
                <div><span>AI / ML</span><strong>SCIKIT-LEARN · PANDAS · NUMPY · LLM INTEGRATION</strong></div>
                <div><span>INFRA</span><strong>DOCKER · NGINX · ELECTRON</strong></div>
                <div><span>CONCEPTS</span><strong>DETERMINISTIC + AI HYBRID · GRACEFUL DEGRADATION · BILINGUAL SYSTEMS</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <SectionLabel number="03" title="CONTACT / NEXT ITERATION" />
          <div className="contact-grid">
            <div>
              <p className="contact-lead">If the work looks useful, send a note.</p>
              <p className="contact-note">I am based in Algiers and available for remote internships and junior roles in software, AI, or data systems.</p>
            </div>
            <div className="contact-links mono">
              <a href="mailto:raniadrounaa@gmail.com"><span>EMAIL</span><strong>raniadrounaa@gmail.com ↗</strong></a>
              <a href={githubBase} target="_blank" rel="noreferrer"><span>GITHUB</span><strong>github.com/RaniaDrouna ↗</strong></a>
              <a href="https://www.linkedin.com/in/rania-drouna-a3a36a262/" target="_blank" rel="noreferrer"><span>LINKEDIN</span><strong>linkedin.com/in/rania-drouna ↗</strong></a>
              <div className="contact-disabled"><span>RESUME</span><strong>NOT READY YET</strong></div>
            </div>
          </div>
          <footer className="footer-line mono">
            <span>RANIA DROUNA / COMPUTER SCIENCE + AI</span>
            <span>END OF TRACE / 2026</span>
          </footer>
        </section>
      </main>
    </div>
  );
}

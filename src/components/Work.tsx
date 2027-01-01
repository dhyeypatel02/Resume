import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdArrowOutward, MdClose, MdLockOutline } from "react-icons/md";
import "./styles/Work.css";

interface ProjectItem {
  number: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tools: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPrivate?: boolean;
}

const projects: ProjectItem[] = [
  {
    number: "01",
    title: "Edu Career",
    category: "Career Guidance Platform",
    description:
      "End-to-end career guidance platform streamlining academic and professional pathways from Class 10 through campus placements with personalized roadmap planning.",
    highlights: [
      "Structured pathway guidance from Class 10 through campus placements",
      "Personalized roadmap planning and decision-support tools",
      "Built with TypeScript and full-stack web architecture",
    ],
    tools: ["TypeScript", "React.js", "Node.js", "MySQL"],
    githubUrl: "https://github.com/dhyeypatel02/edu_career",
    liveUrl: "https://edu-career-five.vercel.app",
  },
  {
    number: "02",
    title: "SpendFlow",
    category: "Personal Expense Tracker",
    description:
      "Personal expense and budget tracking application to record and manage daily income and expenses with a clean, intuitive interface.",
    highlights: [
      "Daily income and expense logging with clear balance overview",
      "Simplified personal budget management workflow",
      "Responsive, fast frontend built with TypeScript & React",
    ],
    tools: ["TypeScript", "React.js", "HTML5", "CSS3"],
    githubUrl: "https://github.com/dhyeypatel02/SpendFlow",
    liveUrl: "https://spendflow-iota.vercel.app/",
  },
  {
    number: "03",
    title: "CashBook",
    category: "Business Cashbook & Expense App",
    description:
      "A modern business cashbook and expense management web app built with React, TypeScript, Tailwind CSS, and Firebase.",
    highlights: [
      "Real-time business cashbook and expense tracking",
      "Modern responsive UI styled with Tailwind CSS",
      "Cloud persistence powered by Firebase",
    ],
    tools: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
    githubUrl: "https://github.com/dhyeypatel02/CashBook",
    liveUrl: "https://cash-book-murex.vercel.app",
  },
  {
    number: "04",
    title: "Quiz Application",
    category: "Interactive Java GUI App",
    description:
      "Interactive GUI-based quiz app featuring multiple-choice questions, a countdown timer, and real-time score tracking built with OOP principles.",
    highlights: [
      "Multiple-choice question flow with countdown timer",
      "Real-time score calculation and instant feedback",
      "Clean object-oriented Java architecture and responsive GUI",
    ],
    tools: ["Java", "OOP", "Swing / GUI"],
    isPrivate: true,
  },
];

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [filter, setFilter] = useState<"all" | "public" | "private">("all");

  const filteredProjects = projects.filter((p) => {
    if (filter === "public") return !p.isPrivate;
    if (filter === "private") return Boolean(p.isPrivate);
    return true;
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="work-section" id="projects">
      <div className="work-container section-container">
        <div className="work-top-bar">
          <div>
            <h2>
              My <span>Projects</span>
            </h2>
            <p className="work-subtitle">
              Full-stack, finance, and desktop applications — click any card for
              details.
            </p>
          </div>
          <div className="work-filters" data-cursor="disable">
            {(
              [
                ["all", `All (${projects.length})`],
                ["public", `Public (${projects.filter((p) => !p.isPrivate).length})`],
                ["private", `Private (${projects.filter((p) => p.isPrivate).length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`work-filter-btn ${
                  filter === key ? "work-filter-active" : ""
                }`}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              className="project-card"
              key={project.number}
              onClick={() => setSelectedProject(project)}
              data-cursor="disable"
            >
              <div className="project-card-top">
                <div className="project-header">
                  <span className="project-number">{project.number}</span>
                  {project.isPrivate || !project.githubUrl ? (
                    <span className="project-private-badge">
                      <MdLockOutline /> Private Repo
                    </span>
                  ) : (
                    <div className="project-header-actions">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-live-link"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="disable"
                          aria-label={`Run ${project.title} live`}
                        >
                          Live Demo <MdArrowOutward />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                        onClick={(e) => e.stopPropagation()}
                        data-cursor="disable"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        GitHub <MdArrowOutward />
                      </a>
                    </div>
                  )}
                </div>
                <h3>{project.title}</h3>
                <h4>{project.category}</h4>
                <p className="project-desc">{project.description}</p>
              </div>
              <div className="project-card-bottom">
                <div className="project-tags">
                  {project.tools.map((tool) => (
                    <span className="project-tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
                <span className="project-details-hint">Details →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject &&
        createPortal(
          <div
            className="project-modal-backdrop"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="project-modal"
              onClick={(e) => e.stopPropagation()}
              data-cursor="disable"
            >
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <MdClose />
              </button>
              <span className="project-number">{selectedProject.number}</span>
              <h3>{selectedProject.title}</h3>
              <h4>{selectedProject.category}</h4>
              <p className="project-desc">{selectedProject.description}</p>
              <ul className="project-modal-list">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="project-tags">
                {selectedProject.tools.map((tool) => (
                  <span className="project-tag" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
              <div className="project-modal-footer">
                {selectedProject.isPrivate || !selectedProject.githubUrl ? (
                  <span className="project-private-badge">
                    <MdLockOutline /> Private Repository
                  </span>
                ) : (
                  <div className="project-modal-actions">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-modal-cta"
                      >
                        Run Live <MdArrowOutward />
                      </a>
                    )}
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-modal-secondary"
                    >
                      View on GitHub <MdArrowOutward />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default Work;

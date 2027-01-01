import { MdCode, MdPsychology, MdShowChart, MdStorage } from "react-icons/md";
import "./styles/WhatIDo.css";

interface PillarItem {
  icon: JSX.Element;
  title: string;
  description: string;
  tags: string[];
}

const pillars: PillarItem[] = [
  {
    icon: <MdCode />,
    title: "Web Development",
    description:
      "Building responsive and user-friendly websites using HTML, CSS and JavaScript, with an interest in modern web technologies.",
    tags: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js"],
  },
  {
    icon: <MdPsychology />,
    title: "AI & Machine Learning",
    description:
      "Exploring machine learning concepts and developing intelligent solutions using Python and data-driven approaches.",
    tags: ["Python", "Machine Learning", "Scikit-learn", "NLP"],
  },
  {
    icon: <MdStorage />,
    title: "Database & Application Development",
    description:
      "Developing practical applications to manage information, organize data and simplify everyday tasks.",
    tags: ["MySQL", "Java", "C++", "REST APIs"],
  },
  {
    icon: <MdShowChart />,
    title: "Data Analysis",
    description:
      "Working with data using Python, Pandas, NumPy and Excel to explore information and identify useful insights.",
    tags: ["Python", "Pandas", "NumPy", "Excel"],
  },
];

const WhatIDo = () => {
  return (
    <div className="whatIDO">
      <div className="what-box what-box-left">
        <div className="what-heading-wrap">
          <h2 className="title">
            W<span className="hat-h2">HAT</span>
            <div>
              I<span className="do-h2"> DO</span>
            </div>
          </h2>
          <h3 className="what-tagline">
            Turning ideas into practical digital solutions.
          </h3>
          <p className="what-intro">
            I enjoy building applications, exploring new technologies, and
            solving real-world problems through programming and development.
          </p>
        </div>
      </div>

      <div className="what-box what-box-right">
        <div className="what-box-in">
          <div className="what-pillars-grid">
            {pillars.map((item) => (
              <div className="what-pillar-card" key={item.title}>
                <div className="what-pillar-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="what-content-flex">
                  {item.tags.map((tag) => (
                    <div className="what-tags" key={tag}>
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

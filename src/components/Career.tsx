import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.E./B.Tech in Computer Science</h4>
                <h5>Indus University · Ahmedabad, Gujarat, India</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              Currently in the 8th Semester, focusing on core computer science
              fundamentals, full-stack web development, and modern software
              engineering practices.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack &amp; AI/ML Projects</h4>
                <h5>Personal &amp; Academic Work</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building responsive full-stack web applications and exploring
              AI/ML, data analysis, and intelligent solutions with React,
              TypeScript, Node.js, and Python as a Final-Year CS Engineer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

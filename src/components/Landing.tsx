import { PropsWithChildren } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              DHYEY <span>PATEL</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Final-Year</h3>
            <h2 className="landing-info-h2">
              <span className="landing-h2-1">CS Engineer</span>
              <span className="landing-h2-2">Developer</span>
            </h2>
            <p className="landing-subrole">Full-Stack · AI &amp; ML</p>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

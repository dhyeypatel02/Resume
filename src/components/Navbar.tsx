import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.4,
      speed: 1.0,
      smoothTouch: 0.1,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          let elem = e.currentTarget as HTMLAnchorElement;
          let section = elem.getAttribute("data-href");
          smoother.scrollTo(section, true, "top top");
        }
      });
    });

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 60);
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      const sections = ["contact", "projects", "about"];
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = `#${id}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    const onResize = () => ScrollSmoother.refresh(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <a href="/#" className="navbar-title" data-cursor="disable">
          Portfolio by DP
        </a>
        <a
          href="mailto:dhyeypatel0204@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          dhyeypatel0204@gmail.com
        </a>
        <ul>
          <li>
            <a
              data-href="#about"
              href="#about"
              className={activeSection === "#about" ? "nav-active" : ""}
            >
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a
              data-href="#projects"
              href="#projects"
              className={activeSection === "#projects" ? "nav-active" : ""}
            >
              <HoverLinks text="PROJECTS" />
            </a>
          </li>
          <li>
            <a
              data-href="#contact"
              href="#contact"
              className={activeSection === "#contact" ? "nav-active" : ""}
            >
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;

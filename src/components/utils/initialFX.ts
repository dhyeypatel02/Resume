import { SplitText } from "gsap/SplitText";
import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#06131f",
    duration: 0.5,
    delay: 1,
  });

  const landingText = new SplitText(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    {
      type: "chars,lines",
      linesClass: "split-line",
    }
  );
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 40, filter: "blur(4px)" },
    {
      opacity: 1,
      duration: 1.0,
      filter: "blur(0px)",
      ease: "power3.out",
      y: 0,
      stagger: 0.02,
      delay: 0.2,
    }
  );

  gsap.fromTo(
    [".landing-info-h2", ".landing-subrole"],
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      duration: 1.0,
      ease: "power2.out",
      y: 0,
      delay: 0.55,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.0,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  // Smooth non-overlapping role switcher between "CS Engineer" and "Developer"
  const roleTl = gsap.timeline({ repeat: -1 });
  roleTl
    .set(".landing-h2-1", { autoAlpha: 1, y: 0 })
    .set(".landing-h2-2", { autoAlpha: 0, y: 24 })
    .to(".landing-h2-1", {
      autoAlpha: 0,
      y: -24,
      duration: 0.55,
      ease: "power2.in",
      delay: 2.8,
    })
    .to(
      ".landing-h2-2",
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
      },
      "-=0.2"
    )
    .to(".landing-h2-2", {
      autoAlpha: 0,
      y: -24,
      duration: 0.55,
      ease: "power2.in",
      delay: 2.8,
    })
    .fromTo(
      ".landing-h2-1",
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out",
      },
      "-=0.2"
    );
}

import * as THREE from "three";
import { GLTF } from "three-stdlib";
import { gsap } from "gsap";

const setAnimations = (gltf: GLTF) => {
  const character = gltf.scene;
  const mixer = new THREE.AnimationMixer(character);

  function startIntro() {
    gsap.fromTo(
      character.scale,
      { x: 0.85, y: 0.85, z: 0.85 },
      { x: 1, y: 1, z: 1, duration: 1.4, ease: "power3.out" }
    );
  }

  function hover(gltfObj: GLTF, hoverDiv: HTMLDivElement) {
    const eyeL = gltfObj.scene.getObjectByName("eyeL");
    const eyeR = gltfObj.scene.getObjectByName("eyeR");
    const smile = gltfObj.scene.getObjectByName("ledSmile");

    const onHoverFace = () => {
      if (eyeL && eyeR) {
        gsap.to([eyeL.scale, eyeR.scale], {
          y: 1.3,
          x: 1.15,
          duration: 0.3,
          ease: "back.out(2)",
        });
      }
      if (smile) {
        gsap.to(smile.scale, {
          x: 1.32,
          y: 0.95,
          duration: 0.3,
          ease: "back.out(2)",
        });
      }
    };

    const onLeaveFace = () => {
      if (eyeL && eyeR) {
        gsap.to([eyeL.scale, eyeR.scale], {
          y: 1,
          x: 1,
          duration: 0.35,
          ease: "power2.out",
        });
      }
      if (smile) {
        gsap.to(smile.scale, {
          x: 1.15,
          y: 0.75,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    };

    if (!hoverDiv) return;
    hoverDiv.addEventListener("mouseenter", onHoverFace);
    hoverDiv.addEventListener("mouseleave", onLeaveFace);
    return () => {
      hoverDiv.removeEventListener("mouseenter", onHoverFace);
      hoverDiv.removeEventListener("mouseleave", onLeaveFace);
    };
  }

  return { mixer, startIntro, hover };
};

export default setAnimations;

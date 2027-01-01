import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../Loading";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();

  const characterRef = useRef<THREE.Object3D | null>(null);
  const [mood, setMood] = useState<"happy" | "coding" | "focused">("happy");
  const moodRef = useRef<"happy" | "coding" | "focused">("happy");
  useEffect(() => {
    moodRef.current = mood;
  }, [mood]);
  useEffect(() => {
    if (canvasDiv.current) {
      let rect = canvasDiv.current.getBoundingClientRect();
      let container = { width: rect.width, height: rect.height };
      const aspect = container.width / container.height;
      const scene = sceneRef.current;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      canvasDiv.current.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
      camera.position.z = 10;
      camera.position.set(0, aspect < 0.85 ? 12.7 : 13.1, 24.7);
      camera.zoom = aspect < 0.85 ? 0.72 : 1.1;
      camera.updateProjectionMatrix();

      let isCancelled = false;
      let headBone: THREE.Object3D | null = null;
      let screenLight: any | null = null;
      let loadedCharacter: THREE.Object3D | null = null;
      let mixer: THREE.AnimationMixer;

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      let progress = setProgress((value) => setLoading(value));
      const { loadCharacter } = setCharacter(renderer, scene, camera);

      const onResize = () => {
        if (loadedCharacter) {
          handleResize(renderer, camera, canvasDiv, loadedCharacter);
        }
      };

      loadCharacter().then((gltf) => {
        if (isCancelled || !gltf) return;
        const animations = setAnimations(gltf);
        hoverDivRef.current && animations.hover(gltf, hoverDivRef.current);
        mixer = animations.mixer;
        let character = gltf.scene;
        const existing = scene.getObjectByName(character.name);
        if (existing) scene.remove(existing);
        loadedCharacter = character;
        characterRef.current = character;
        scene.add(character);
        headBone = character.getObjectByName("spine006") || null;
        screenLight = character.getObjectByName("screenlight") || null;
        progress.loaded().then(() => {
          if (isCancelled) return;
          setTimeout(() => {
            if (isCancelled) return;
            light.turnOnLights();
            animations.startIntro();
          }, 2500);
        });
        window.addEventListener("resize", onResize);
      });

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };
      const onTouchMove = (event: TouchEvent) => {
        handleTouchMove(event, (x, y) => (mouse = { x, y }));
      };
      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchmove", onTouchMove, { passive: true });
        landingDiv.addEventListener("touchend", onTouchEnd);
      }
      const animate = () => {
        requestAnimationFrame(animate);
        // Pause expensive 3D rendering when scrolled past the hero/whatIDo sections
        if (window.scrollY > window.innerHeight * 2.5) {
          return;
        }
        const delta = clock.getDelta();
        const elapsed = clock.elapsedTime;
        if (headBone) {
          // Subtle idle breathing & micro-sway layered with mouse head-tracking
          const idleX = Math.sin(elapsed * 1.1) * 0.04;
          const idleY = Math.cos(elapsed * 0.85) * 0.025;
          handleHeadRotation(
            headBone,
            mouse.x + idleX,
            mouse.y + idleY,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp
          );
          light.setPointLight(screenLight);
        }
        if (loadedCharacter) {
          // Smooth levitation / floating motion
          loadedCharacter.position.y = Math.sin(elapsed * 1.6) * 0.08;

          const ring1 = loadedCharacter.getObjectByName("orbitRing1");
          const ring2 = loadedCharacter.getObjectByName("orbitRing2");
          const coreGem = loadedCharacter.getObjectByName("chestCore");
          if (ring1) ring1.rotation.z = elapsed * (moodRef.current === "coding" ? 1.4 : 0.45);
          if (ring2) ring2.rotation.z = -elapsed * (moodRef.current === "coding" ? 1.1 : 0.35);
          if (coreGem) coreGem.rotation.y = elapsed * (moodRef.current === "coding" ? 3.5 : 1.4);

          // Natural periodic LED eye blink + mood expression
          const blinkCycle = elapsed % 3.8;
          const isBlinking = blinkCycle > 3.65;
          const eyeL = loadedCharacter.getObjectByName("eyeL");
          const eyeR = loadedCharacter.getObjectByName("eyeR");
          const smile = loadedCharacter.getObjectByName("ledSmile");
          if (eyeL && eyeR) {
            const moodEyeY = moodRef.current === "focused" ? 0.55 : 1;
            const targetY = isBlinking ? 0.12 : moodEyeY;
            eyeL.scale.y = THREE.MathUtils.lerp(eyeL.scale.y, targetY, 0.35);
            eyeR.scale.y = THREE.MathUtils.lerp(eyeR.scale.y, targetY, 0.35);
          }
          if (smile) {
            const targetSmileY =
              moodRef.current === "happy"
                ? 0.78
                : moodRef.current === "coding"
                ? 0.55
                : 0.2;
            smile.scale.y = THREE.MathUtils.lerp(smile.scale.y, targetSmileY, 0.15);
          }
        }
        if (mixer) {
          mixer.update(delta);
        }
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        isCancelled = true;
        scene.clear();
        renderer.dispose();
        window.removeEventListener("resize", onResize);
        if (canvasDiv.current && renderer.domElement.parentNode === canvasDiv.current) {
          canvasDiv.current.removeChild(renderer.domElement);
        }
        document.removeEventListener("mousemove", onMouseMove);
        if (landingDiv) {
          landingDiv.removeEventListener("touchmove", onTouchMove);
          landingDiv.removeEventListener("touchend", onTouchEnd);
        }
      };
    }
  }, []);

  const triggerSpin = () => {
    const target = characterRef.current;
    if (!target) return;
    const torso = target.getObjectByName("spine005") || target;
    gsap.killTweensOf(torso.rotation, "y");
    const nextY = Math.round(torso.rotation.y / (Math.PI * 2)) * Math.PI * 2 + Math.PI * 2;
    gsap.to(torso.rotation, {
      y: nextY,
      duration: 1.0,
      ease: "power2.inOut",
      onComplete: () => {
        torso.rotation.y = 0;
      },
    });
  };

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div
            className="character-hover"
            ref={hoverDivRef}
            onClick={triggerSpin}
            title="Click to spin!"
          ></div>
        </div>
        <div className="character-hud" data-cursor="disable">
          {(["happy", "coding", "focused"] as const).map((m) => (
            <button
              key={m}
              type="button"
              className={`hud-btn ${mood === m ? "hud-active" : ""}`}
              onClick={() => setMood(m)}
            >
              {m}
            </button>
          ))}
          <button type="button" className="hud-btn" onClick={triggerSpin}>
            spin 360°
          </button>
        </div>
      </div>
    </>
  );
};

export default Scene;

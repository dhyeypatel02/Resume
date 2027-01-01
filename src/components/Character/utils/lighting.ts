import * as THREE from "three";
import { gsap } from "gsap";

function createStudioEnvTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;

  // Deep midnight-navy to cool slate base gradient (zero purple)
  const bg = ctx.createLinearGradient(0, 0, 0, 128);
  bg.addColorStop(0, "#0ea5e9");
  bg.addColorStop(0.45, "#0c2438");
  bg.addColorStop(1, "#06131f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 128);

  // Soft studio softbox highlights (cool white, cyan, emerald)
  const addGlow = (x: number, y: number, r: number, color: string) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };

  addGlow(64, 36, 48, "rgba(224, 247, 255, 0.85)");
  addGlow(192, 42, 44, "rgba(34, 211, 238, 0.75)");
  addGlow(128, 86, 40, "rgba(52, 211, 153, 0.45)");

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const setLighting = (scene: THREE.Scene) => {
  const directionalLight = new THREE.DirectionalLight(0x67e8f9, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.PointLight(0x22d3ee, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  // Warm front-right key light for natural definition
  const keyLight = new THREE.DirectionalLight(0xe0f2fe, 0);
  keyLight.position.set(3.5, 5, 6);
  scene.add(keyLight);

  // Cool emerald-teal rim light from the left for 3D depth separation
  const rimLight = new THREE.DirectionalLight(0x34d399, 0);
  rimLight.position.set(-4, 4, -3);
  scene.add(rimLight);

  // Purple-free studio environment reflections
  const envTexture = createStudioEnvTexture();
  scene.environment = envTexture;
  scene.environmentIntensity = 0;

  function setPointLight(screenLight: any) {
    if (screenLight.material.opacity > 0.9) {
      pointLight.intensity = screenLight.material.emissiveIntensity * 20;
    } else {
      pointLight.intensity = 0;
    }
  }
  const duration = 2;
  const ease = "power2.inOut";
  function turnOnLights() {
    gsap.to(scene, {
      environmentIntensity: 0.75,
      duration: duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration: duration,
      ease: ease,
    });
    gsap.to(keyLight, {
      intensity: 1.0,
      duration: duration,
      ease: ease,
    });
    gsap.to(rimLight, {
      intensity: 1.15,
      duration: duration,
      ease: ease,
    });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  }

  return { setPointLight, turnOnLights };
};

export default setLighting;

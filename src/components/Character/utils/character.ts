import * as THREE from "three";
import { GLTF } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

const setCharacter = (
  _renderer: THREE.WebGLRenderer,
  _scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loadCharacter = (): Promise<GLTF | null> => {
    return new Promise((resolve) => {
      const root = new THREE.Group();
      root.name = "DevAvatarRoot";

      // --- Materials (Warm Stylized Skin + Midnight Navy & Cyan Outfit) ---
      const skinMat = new THREE.MeshStandardMaterial({
        color: 0xd89b78,
        roughness: 0.58,
        metalness: 0.02,
      });
      const hairMat = new THREE.MeshStandardMaterial({
        color: 0x141923,
        roughness: 0.45,
        metalness: 0.08,
      });
      const hoodieMat = new THREE.MeshStandardMaterial({
        color: 0x143352,
        roughness: 0.78,
        metalness: 0.08,
      });
      const darkSlateMat = new THREE.MeshStandardMaterial({
        color: 0x0b1c2e,
        roughness: 0.35,
        metalness: 0.55,
      });
      const cyanGlowMat = new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 1.8,
        roughness: 0.2,
      });
      const scleraMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.2,
      });
      const pupilMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.15,
      });
      const mouthMat = new THREE.MeshStandardMaterial({
        color: 0x5c2b29,
        roughness: 0.5,
      });

      // --- Upper Body Pivot (spine005) ---
      const spine005 = new THREE.Group();
      spine005.name = "spine005";
      spine005.position.set(0, 11.15, 0);
      root.add(spine005);

      // Hoodie Torso
      const torso = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 0.72, 1.85, 32),
        hoodieMat
      );
      torso.position.set(0, 0.2, 0);
      torso.scale.set(1.16, 1, 0.72);
      torso.castShadow = true;
      torso.receiveShadow = true;
      spine005.add(torso);

      // Hoodie Zipper Accent
      const zipper = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 1.65, 0.08),
        cyanGlowMat
      );
      zipper.position.set(0, 0.25, 0.63);
      spine005.add(zipper);

      // Chest Core Emblem
      const coreGem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.11, 0),
        cyanGlowMat
      );
      coreGem.name = "chestCore";
      coreGem.position.set(0.32, 0.58, 0.62);
      spine005.add(coreGem);

      // Shoulders & Arms
      [-0.94, 0.94].forEach((x) => {
        const shoulder = new THREE.Mesh(
          new THREE.SphereGeometry(0.42, 24, 24),
          hoodieMat
        );
        shoulder.position.set(x, 0.84, 0);
        shoulder.scale.set(1, 0.95, 0.84);
        spine005.add(shoulder);

        const arm = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.25, 0.92, 12, 20),
          hoodieMat
        );
        arm.position.set(x * 1.14, 0.16, 0.1);
        arm.rotation.z = x > 0 ? -0.18 : 0.18;
        arm.rotation.x = -0.2;
        spine005.add(arm);
      });

      // Hoodie Collar
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.11, 16, 36),
        darkSlateMat
      );
      collar.position.set(0, 1.12, 0);
      collar.rotation.x = Math.PI / 2;
      spine005.add(collar);

      // Neck
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.27, 0.48, 24),
        skinMat
      );
      neck.position.set(0, 1.32, 0);
      spine005.add(neck);

      // --- Head Pivot (spine006) ---
      const spine006 = new THREE.Group();
      spine006.name = "spine006";
      spine006.position.set(0, 1.56, 0);
      spine005.add(spine006);

      // Stylized Rounded Head
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.88, 36, 36),
        skinMat
      );
      head.position.set(0, 0.45, 0);
      head.scale.set(1.02, 1.04, 0.96);
      head.castShadow = true;
      spine006.add(head);

      // Ears
      [-0.88, 0.88].forEach((x) => {
        const ear = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 20, 20),
          skinMat
        );
        ear.position.set(x, 0.44, -0.02);
        ear.scale.set(0.55, 0.9, 0.65);
        spine006.add(ear);
      });

      // Nose
      const nose = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 18, 18),
        skinMat
      );
      nose.position.set(0, 0.39, 0.86);
      nose.scale.set(0.95, 1.05, 0.9);
      spine006.add(nose);

      // Clean Stylized Hair Cap (sits cleanly above forehead, no clipping)
      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(
          0.93,
          32,
          24,
          0,
          Math.PI * 2,
          0,
          Math.PI * 0.48
        ),
        hairMat
      );
      hairCap.position.set(0, 0.52, -0.04);
      hairCap.rotation.x = -0.18;
      hairCap.scale.set(1.02, 1.01, 0.98);
      spine006.add(hairCap);

      // Expressive Eyes (Sclera + Pupil + Catchlight)
      [-0.28, 0.28].forEach((x, idx) => {
        const eyeHolder = new THREE.Group();
        eyeHolder.name = idx === 0 ? "eyeL" : "eyeR";
        eyeHolder.position.set(x, 0.52, 0.81);

        const sclera = new THREE.Mesh(
          new THREE.SphereGeometry(0.13, 20, 20),
          scleraMat
        );
        sclera.scale.set(1, 1.1, 0.5);
        eyeHolder.add(sclera);

        const pupil = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 18, 18),
          pupilMat
        );
        pupil.position.set(0, 0, 0.055);
        pupil.scale.set(1, 1.08, 0.5);
        eyeHolder.add(pupil);

        const catchlight = new THREE.Mesh(
          new THREE.SphereGeometry(0.024, 10, 10),
          scleraMat
        );
        catchlight.position.set(0.03, 0.032, 0.086);
        eyeHolder.add(catchlight);

        spine006.add(eyeHolder);

        // Eyebrows
        const brow = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.034, 0.19, 8, 12),
          hairMat
        );
        brow.name = idx === 0 ? "browL" : "browR";
        brow.position.set(x, 0.73, 0.81);
        brow.rotation.z = Math.PI / 2 + (idx === 0 ? 0.06 : -0.06);
        spine006.add(brow);
      });

      // Warm Smiling Mouth Arc (clearly visible on face surface)
      const smileArc = new THREE.Mesh(
        new THREE.TorusGeometry(0.15, 0.024, 12, 24, Math.PI * 0.78),
        mouthMat
      );
      smileArc.name = "ledSmile";
      smileArc.position.set(0, 0.23, 0.84);
      smileArc.rotation.z = Math.PI * 1.11;
      smileArc.scale.set(1.15, 0.72, 0.6);
      spine006.add(smileArc);

      // Sleek Developer Headphones (clear of head & hair)
      [-1.01, 1.01].forEach((x) => {
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.27, 0.27, 0.14, 28),
          darkSlateMat
        );
        cup.position.set(x, 0.46, -0.02);
        cup.rotation.z = Math.PI / 2;
        spine006.add(cup);

        const glowRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.19, 0.022, 10, 28),
          cyanGlowMat
        );
        glowRing.position.set(x + (x > 0 ? 0.075 : -0.075), 0.46, -0.02);
        glowRing.rotation.y = Math.PI / 2;
        spine006.add(glowRing);
      });

      const headband = new THREE.Mesh(
        new THREE.TorusGeometry(1.03, 0.048, 12, 36, Math.PI),
        darkSlateMat
      );
      headband.position.set(0, 0.48, -0.02);
      headband.scale.set(1, 1.05, 1);
      spine006.add(headband);

      // --- Compatibility Nodes for GsapScroll.ts & lighting.ts ---
      const screenlight = new THREE.Mesh(
        new THREE.PlaneGeometry(0.1, 0.1),
        new THREE.MeshStandardMaterial({
          color: 0x67e8f9,
          emissive: 0x22d3ee,
          emissiveIntensity: 0,
          transparent: true,
          opacity: 0,
        })
      );
      screenlight.name = "screenlight";
      screenlight.position.set(0, 11.2, 1.5);
      root.add(screenlight);

      const plane004 = new THREE.Group();
      plane004.name = "Plane004";
      const monitorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.1, 0.1),
        new THREE.MeshStandardMaterial({
          name: "Material.027",
          color: 0xffffff,
          transparent: true,
          opacity: 0,
        })
      );
      plane004.add(monitorMesh);
      root.add(plane004);

      const footR = new THREE.Object3D();
      footR.name = "footR";
      root.add(footR);
      const footL = new THREE.Object3D();
      footL.name = "footL";
      root.add(footL);

      const gltfCompat = {
        scene: root,
        scenes: [root],
        animations: [],
        cameras: [],
        asset: {},
        parser: null as any,
        userData: {},
      } as GLTF;

      setCharTimeline(root, camera);
      setAllTimeline();
      footR.position.y = 3.36;
      footL.position.y = 3.36;

      resolve(gltfCompat);
    });
  };

  return { loadCharacter };
};

export default setCharacter;

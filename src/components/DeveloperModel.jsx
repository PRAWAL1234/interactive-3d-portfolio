import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

const TYPING_BONES = [
  "thighL",
  "thighR",
  "shinL",
  "shinR",
  "forearmL",
  "forearmR",
  "handL",
  "handR",
  "f_pinky",
  "f_ring",
  "f_middle",
  "f_index",
  "thumb",
  "palm",
  "upper_arm",
];

// Exact 3/4 isometric perspective matching Image 2 reference (~43 degrees)
const BASE_ROT_Y = 0.75; // ~43 degrees: shows both eyes, smile, both arms, keyboard & monitor in full 3/4 view
const BASE_ROT_X = -0.02;

function findNode(root, name) {
  return root.getObjectByName(name) || root.getObjectByName(name.replace(/\./g, ""));
}

function aimBoneWorld(root, boneName, targetWorldDir, rollRad = 0) {
  root.updateMatrixWorld(true);
  const bone = findNode(root, boneName);
  if (!bone || !bone.parent) return;
  const parentWQ = new THREE.Quaternion();
  bone.parent.getWorldQuaternion(parentWQ);
  const localDir = targetWorldDir
    .clone()
    .normalize()
    .applyQuaternion(parentWQ.clone().invert());
  const q = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    localDir
  );
  if (rollRad) {
    q.multiply(
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rollRad)
    );
  }
  bone.quaternion.copy(q);
}

function applyStandingCrossedArmsPose(root) {
  // Left arm (tucked slightly lower across front of chest)
  aimBoneWorld(root, "upper_arm.L", new THREE.Vector3(0.42, -1.78, 0.58), -0.15);
  aimBoneWorld(root, "forearm.L", new THREE.Vector3(-2.1, -0.05, 0.78), 0.15);
  aimBoneWorld(root, "hand.L", new THREE.Vector3(-1.4, 0.08, -0.45), -0.2);

  // Right arm (crossed smoothly in front over left forearm)
  aimBoneWorld(root, "upper_arm.R", new THREE.Vector3(-0.42, -1.62, 0.88), 0.15);
  aimBoneWorld(root, "forearm.R", new THREE.Vector3(2.1, 0.25, 0.78), -0.15);
  aimBoneWorld(root, "hand.R", new THREE.Vector3(1.4, 0.0, -0.45), 0.2);

  // Gently curl fingers inward so hands rest naturally against opposite arms
  const fingerJoints = [
    "f_index.01",
    "f_index.02",
    "f_middle.01",
    "f_middle.02",
    "f_ring.01",
    "f_ring.02",
    "f_pinky.01",
    "f_pinky.02",
  ];
  ["L", "R"].forEach((side) => {
    fingerJoints.forEach((joint) => {
      const bone = findNode(root, `${joint}.${side}`);
      if (bone) bone.rotateX(-0.34);
    });
  });
}

function createStandingParcelsGroup() {
  const group = new THREE.Group();

  const boxMats = [
    new THREE.MeshStandardMaterial({
      color: "#1b202d",
      roughness: 0.72,
      metalness: 0.14,
    }),
    new THREE.MeshStandardMaterial({
      color: "#212838",
      roughness: 0.68,
      metalness: 0.16,
    }),
    new THREE.MeshStandardMaterial({
      color: "#151a25",
      roughness: 0.76,
      metalness: 0.12,
    }),
  ];

  const tapeMat = new THREE.MeshStandardMaterial({
    color: "#38e1b2",
    roughness: 0.4,
    metalness: 0.25,
    emissive: "#38e1b2",
    emissiveIntensity: 0.12,
  });

  const labelMat = new THREE.MeshStandardMaterial({
    color: "#cbd5e1",
    roughness: 0.55,
    metalness: 0.05,
  });

  const envMat = new THREE.MeshStandardMaterial({
    color: "#e2e8f0",
    roughness: 0.5,
    metalness: 0.08,
  });

  const createBox = (w, h, d, matIdx, pos, rotY = 0) => {
    const crate = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMats[matIdx]);
    crate.add(body);

    // Packing tape along top & slight front lip
    const tapeTop = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.18, 0.03, d + 0.03),
      tapeMat
    );
    tapeTop.position.y = h / 2 + 0.01;
    crate.add(tapeTop);

    // Minimal shipping label on front face
    const label = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.24, h * 0.22, 0.025),
      labelMat
    );
    label.position.set(w * 0.22, h * 0.16, d / 2 + 0.012);
    crate.add(label);

    crate.position.set(pos[0], pos[1], pos[2]);
    crate.rotation.y = rotY;
    return crate;
  };

  // Stack of 5 dark cyber parcel boxes on the right side (y=0 floor aligned)
  group.add(createBox(4.3, 2.7, 3.1, 0, [5.8, 1.35, -0.7], -0.2)); // Large back-right base
  group.add(createBox(2.5, 1.65, 2.1, 1, [6.05, 2.7 + 0.825, -0.5], -0.1)); // Stacked top box
  group.add(createBox(2.1, 1.45, 1.9, 2, [2.75, 0.725, -1.0], 0.18)); // Back-left medium box
  group.add(createBox(3.0, 2.0, 2.4, 1, [7.7, 1.0, 2.05], -0.44)); // Foreground right box
  group.add(createBox(1.55, 1.45, 1.75, 0, [5.25, 0.725, 2.45], -0.32)); // Small foreground box

  // Scattered 3D envelopes on floor & top of foreground box
  const addEnvelope = (pos, rotY, rotX = 0, rotZ = 0, isAccent = false) => {
    const env = new THREE.Group();
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.06, 0.92),
      isAccent ? labelMat : envMat
    );
    env.add(card);

    const seal = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.02, 0.24),
      tapeMat
    );
    seal.position.y = 0.04;
    env.add(seal);

    env.position.set(pos[0], pos[1], pos[2]);
    env.rotation.set(rotX, rotY, rotZ);
    group.add(env);
  };

  addEnvelope([7.65, 2.04, 2.05], -0.15, 0.02, -0.02); // Resting on foreground box
  addEnvelope([3.55, 0.04, 1.2], 0.55); // Floor right-front
  addEnvelope([2.15, 0.04, 0.35], -0.35, 0, 0, true); // Floor near middle box
  addEnvelope([-4.35, 0.04, 1.45], 0.38); // Floor left of character

  return group;
}

export default function DeveloperModel({
  className = "",
  pose = "typing",
  showBoxes = false,
}) {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isStanding = pose === "standing";
    const targetBaseRotY = isStanding ? 0 : BASE_ROT_Y;
    const targetBaseRotX = isStanding ? 0 : BASE_ROT_X;

    let width = container.clientWidth || 520;
    let height = container.clientHeight || 620;

    // 1. Scene & Camera framed for typing (3/4 desk) or standing (full front body)
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    const updateStandingCamera = (w, h) => {
      const aspect = w / (h || 1);
      if (showBoxes) {
        if (aspect < 1.35) {
          camera.position.set(1.3, 8.2, 26.5);
          camera.lookAt(1.3, 7.2, 0);
        } else {
          camera.position.set(2.3, 8.2, 23.8);
          camera.lookAt(2.3, 7.2, 0);
        }
      } else {
        camera.position.set(0, 8.6, 23.5);
        camera.lookAt(0, 7.6, 0);
      }
    };

    if (isStanding) {
      updateStandingCamera(width, height);
    } else {
      camera.position.set(0, 10.5, 24);
      camera.lookAt(0, 7.2, 0);
    }
    camera.updateProjectionMatrix();

    // 2. WebGL Renderer with clean alpha transparency & capped pixelRatio for light load
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    // 3. Balanced Lighting matching theme
    const ambientLight = new THREE.AmbientLight(0xffffff, isStanding ? 0.8 : 0.65);
    scene.add(ambientLight);

    // Key light from top-front
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(2, 12, 10);
    scene.add(keyLight);

    // Cyan/teal rim light on developer
    const rimCyan = new THREE.DirectionalLight(0x2dd4bf, isStanding ? 1.5 : 1.2);
    rimCyan.position.set(-6, 8, -4);
    scene.add(rimCyan);

    // Accent fill light (pink monitor bounce for typing, subtle purple rim for standing)
    const rimAccent = new THREE.PointLight(
      isStanding ? 0xa855f7 : 0xf472b6,
      isStanding ? 1.6 : 2.6,
      22
    );
    rimAccent.position.set(isStanding ? 4.5 : 2.2, 9.5, isStanding ? 3.5 : 2.0);
    scene.add(rimAccent);

    // 4. HDR Environment map
    let envTexture = null;
    const rgbeLoader = new RGBELoader();
    rgbeLoader.load(
      "/models/char_enviorment.hdr",
      (hdrTexture) => {
        hdrTexture.mapping = THREE.EquirectangularReflectionMapping;
        envTexture = hdrTexture;
        scene.environment = hdrTexture;
        scene.environmentIntensity = 0.55;
      },
      undefined,
      (err) => {
        console.warn("HDR environment load warning:", err);
      }
    );

    // 5. Load GLB Character Model
    let mixer = null;
    let model = null;
    let parcelsGroup = null;
    let screenLightMesh = null;
    let headBone = null;
    let neckBone = null;
    let chestBone = null;
    let headRestQ = null;
    let neckRestQ = null;
    let chestRestQ = null;
    const gltfLoader = new GLTFLoader();

    gltfLoader.load(
      "/models/character.glb",
      (gltf) => {
        model = gltf.scene;

        // Apply View Orientation & Center Offset based on pose
        model.rotation.y = targetBaseRotY;
        model.rotation.x = targetBaseRotX;
        if (isStanding) {
          model.position.set(showBoxes ? -1.6 : 0, 0, 0);
        } else {
          model.position.set(-2.5, 0, -2.5);
        }

        // Traverse meshes to hide background/props & apply authentic clothing colors
        model.traverse((child) => {
          if (child.isMesh) {
            // Hide Blender background plane / ground box in all modes
            if (
              child.name === "ground" ||
              child.name === "Plane011" ||
              child.name === "Plane.011" ||
              ((child.name === "Cube002" || child.name === "Cube.002") &&
                child.material?.name === "ground material")
            ) {
              child.visible = false;
            }

            // Authentic hoodie/sweatshirt color (dark charcoal)
            if (
              (child.name === "BODYSHIRT" || child.name === "BODY.SHIRT") &&
              child.material
            ) {
              const shirtMat = child.material.clone();
              shirtMat.color = new THREE.Color("#2a2c33");
              child.material = shirtMat;
            }

            // Authentic pants color (black/dark charcoal)
            if (child.name === "Pant" && child.material) {
              const pantMat = child.material.clone();
              pantMat.color = new THREE.Color("#18191f");
              child.material = pantMat;
            }
          }
        });

        // Hide ground object directly if present
        const groundObj = findNode(model, "ground");
        if (groundObj) groundObj.visible = false;

        if (isStanding) {
          // Hide ALL non-character scene props (table, chair, monitor, stand, keyboard, ground)
          model.children.forEach((child) => {
            if (!child.name.toLowerCase().includes("metarig")) {
              child.visible = false;
            }
          });

          // Pose standing character with arms crossed in front of chest
          applyStandingCrossedArmsPose(model);

          // Store rest quaternions for smooth mouse face-tracking & breathing
          headBone = findNode(model, "spine.006");
          neckBone = findNode(model, "spine.005");
          chestBone = findNode(model, "spine.002");
          if (headBone) headRestQ = headBone.quaternion.clone();
          if (neckBone) neckRestQ = neckBone.quaternion.clone();
          if (chestBone) chestRestQ = chestBone.quaternion.clone();

          // Only play subtle eye blinking in standing pose (no sitting/typing animations)
          if (gltf.animations && gltf.animations.length > 0) {
            mixer = new THREE.AnimationMixer(model);
            const blinkAnim = gltf.animations.find((a) => a.name === "Blink");
            if (blinkAnim) {
              mixer.clipAction(blinkAnim).play();
            }
          }
        } else {
          // Correct foot placement for sitting pose
          const footR = model.getObjectByName("footR");
          const footL = model.getObjectByName("footL");
          if (footR) footR.position.y = 3.36;
          if (footL) footL.position.y = 3.36;

          // Screenlight monitor glow (soft cyan-pink glowing screen)
          screenLightMesh = model.getObjectByName("screenlight");
          if (screenLightMesh && screenLightMesh.material) {
            screenLightMesh.material.transparent = true;
            screenLightMesh.material.opacity = 1;
            screenLightMesh.material.emissive = new THREE.Color("#f472b6");
            screenLightMesh.material.emissiveIntensity = 1.4;
          }

          // Typing Animations setup
          if (gltf.animations && gltf.animations.length > 0) {
            mixer = new THREE.AnimationMixer(model);

            // Intro Animation (poses chair, desk, character initially)
            const introAnim = gltf.animations.find(
              (a) => a.name === "introAnimation"
            );
            if (introAnim) {
              const introAction = mixer.clipAction(introAnim);
              introAction.setLoop(THREE.LoopOnce, 1);
              introAction.clampWhenFinished = true;
              introAction.play();
            }

            // Typing Loop
            const typingAnim = gltf.animations.find((a) => a.name === "typing");
            if (typingAnim) {
              const filteredTracks = typingAnim.tracks.filter((track) =>
                TYPING_BONES.some((bone) => track.name.includes(bone))
              );
              const typingClip = new THREE.AnimationClip(
                "typing_loop",
                typingAnim.duration,
                filteredTracks
              );
              const typingAction = mixer.clipAction(typingClip);
              typingAction.enabled = true;
              typingAction.play();
              typingAction.timeScale = 1.25;
            }

            // Keyboard Keys Animation
            ["key1", "key2", "key5", "key6"].forEach((keyName) => {
              const keyAnim = gltf.animations.find((a) => a.name === keyName);
              if (keyAnim) {
                const keyAction = mixer.clipAction(keyAnim);
                keyAction.play();
                keyAction.timeScale = 1.25;
              }
            });

            // Eye Blinking Animation
            const blinkAnim = gltf.animations.find((a) => a.name === "Blink");
            if (blinkAnim) {
              const blinkAction = mixer.clipAction(blinkAnim);
              blinkAction.play();
            }
          }
        }

        scene.add(model);

        if (isStanding && showBoxes) {
          parcelsGroup = createStandingParcelsGroup();
          scene.add(parcelsGroup);
        }

        setLoading(false);
      },
      undefined,
      (err) => {
        console.error("Failed to load character.glb:", err);
        setLoading(false);
      }
    );

    // 6. Interactive Mouse Parallax (face tracking in standing mode, sway in typing mode)
    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let normMouseX = 0;
    let normMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let isVisible = true;

    const handleMouseMove = (e) => {
      if (!isVisible) return;
      if (isStanding) {
        normMouseX = Math.max(
          -1,
          Math.min(1, (e.clientX / (window.innerWidth || 1)) * 2 - 1)
        );
        normMouseY = Math.max(
          -1,
          Math.min(1, -((e.clientY / (window.innerHeight || 1)) * 2 - 1))
        );
        mouseTargetX = normMouseX * 0.08;
        mouseTargetY = normMouseY * 0.03;
      } else {
        const rect = container.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / (rect.width || 1)) * 2 - 1;
        const y = -(((e.clientY - rect.top) / (rect.height || 1)) * 2 - 1);
        mouseTargetX = x * 0.07;
        mouseTargetY = y * 0.04;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 7. Resize Observer
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 520;
      const newHeight = container.clientHeight || 620;
      if (newWidth <= 0 || newHeight <= 0) return;
      if (isStanding) updateStandingCamera(newWidth, newHeight);
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    // 8. Render Loop (pauses automatically when scrolled out of view to keep GPU lightweight)
    let animationFrameId = 0;
    const clock = new THREE.Clock();
    const tmpEuler = new THREE.Euler(0, 0, 0, "YXZ");
    const tmpQuat = new THREE.Quaternion();

    const animate = () => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }
      animationFrameId = requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.05);

      if (mixer) {
        mixer.update(delta);
      }

      if (model) {
        // Smooth lerp for responsive 3D tilt around base orientation
        const targetRotY = targetBaseRotY + mouseTargetX;
        const targetRotX = targetBaseRotX - mouseTargetY;
        model.rotation.y += (targetRotY - model.rotation.y) * 0.05;
        model.rotation.x += (targetRotX - model.rotation.x) * 0.05;

        if (isStanding) {
          smoothMouseX += (normMouseX - smoothMouseX) * 0.08;
          smoothMouseY += (normMouseY - smoothMouseY) * 0.08;

          if (headBone && headRestQ) {
            tmpEuler.set(-smoothMouseY * 0.26, smoothMouseX * 0.44, 0, "YXZ");
            tmpQuat.setFromEuler(tmpEuler);
            headBone.quaternion.copy(headRestQ).multiply(tmpQuat);
          }
          if (neckBone && neckRestQ) {
            tmpEuler.set(-smoothMouseY * 0.1, smoothMouseX * 0.18, 0, "YXZ");
            tmpQuat.setFromEuler(tmpEuler);
            neckBone.quaternion.copy(neckRestQ).multiply(tmpQuat);
          }
          if (chestBone && chestRestQ) {
            const breath = Math.sin(clock.getElapsedTime() * 1.8) * 0.015;
            tmpEuler.set(breath, smoothMouseX * 0.05, 0, "YXZ");
            tmpQuat.setFromEuler(tmpEuler);
            chestBone.quaternion.copy(chestRestQ).multiply(tmpQuat);
          }
        }
      }

      // Subtle dynamic monitor screen flicker in typing mode
      if (!isStanding && screenLightMesh && screenLightMesh.material) {
        const flicker = 1.3 + Math.sin(clock.getElapsedTime() * 3.5) * 0.12;
        screenLightMesh.material.emissiveIntensity = flicker;
      }

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          clock.getDelta(); // reset delta spike after pause
          if (!animationFrameId) animate();
        } else if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(container);

    animate();

    // 9. Cleanup
    return () => {
      isVisible = false;
      observer.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);

      if (envTexture) envTexture.dispose();
      [model, parcelsGroup].forEach((rootObj) => {
        if (!rootObj) return;
        rootObj.traverse((child) => {
          if (child.isMesh) {
            child.geometry?.dispose();
            if (Array.isArray(child.material)) {
              child.material.forEach((m) => m.dispose());
            } else {
              child.material?.dispose();
            }
          }
        });
      });
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [pose, showBoxes]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-[420px] sm:h-[480px] md:h-[540px] lg:h-[620px] flex items-center justify-center select-none ${className}`}
    >
      {/* Loading Indicator */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-10 h-10 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Atmospheric Floor Shadows & Glowing Reflection under chair and table legs */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-72 sm:w-88 h-12 bg-black/90 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-56 sm:w-64 h-8 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function NeuralCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Graceful WebGL fallback
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 9.5;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    // Master group for parallax & scroll
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Central Morphing AI Neural Core (Custom GLSL Shader Sphere)
    const coreGroup = new THREE.Group();
    coreGroup.position.set(2.8, 0.2, -1.2);
    rootGroup.add(coreGroup);

    const coreUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    const coreVertexShader = /* glsl */ `
      uniform float uTime;
      uniform vec2 uMouse;
      varying vec3 vNormal;
      varying float vDisplacement;
      varying vec3 vPosition;

      // Simplex-like smooth 3D wave displacement
      float wave(vec3 p, float t) {
        return sin(p.x * 2.6 + t * 1.1) * cos(p.y * 2.4 - t * 0.9) * sin(p.z * 2.2 + t * 0.8)
             + 0.45 * sin(p.x * 5.2 - t * 1.6 + p.y * 3.1);
      }

      void main() {
        vNormal = normalize(normalMatrix * normal);
        float disp = wave(position, uTime) * 0.22;
        disp += (uMouse.x * position.x + uMouse.y * position.y) * 0.08;
        vDisplacement = disp;
        vec3 newPosition = position + normal * disp;
        vPosition = newPosition;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      }
    `;

    const coreFragmentShader = /* glsl */ `
      uniform float uTime;
      varying vec3 vNormal;
      varying float vDisplacement;
      varying vec3 vPosition;

      void main() {
        vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
        float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.6);

        vec3 deepViolet = vec3(0.28, 0.12, 0.65);
        vec3 electricPurple = vec3(0.58, 0.34, 0.98);
        vec3 neuralCyan = vec3(0.10, 0.82, 0.94);

        float pulse = 0.5 + 0.5 * sin(vDisplacement * 8.0 + uTime * 1.5);
        vec3 baseColor = mix(deepViolet, electricPurple, smoothstep(-0.2, 0.25, vDisplacement));
        vec3 finalColor = mix(baseColor, neuralCyan, fresnel * 0.85 + pulse * 0.2);

        float alpha = 0.14 + fresnel * 0.58;
        gl_FragColor = vec4(finalColor, alpha);
      }
    `;

    const coreGeo = new THREE.IcosahedronGeometry(2.15, 24);
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: coreVertexShader,
      fragmentShader: coreFragmentShader,
      uniforms: coreUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Wireframe geodesic shell around neural core
    const wireGeo = new THREE.IcosahedronGeometry(2.52, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(wireMesh);

    // Orbital telemetry rings
    const ringGeo1 = new THREE.TorusGeometry(3.1, 0.008, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.15;
    coreGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.65, 0.006, 12, 140);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    coreGroup.add(ring2);

    // 2. Interactive 3D Neural Network Constellation (Nodes + Synapses)
    const isMobile = window.innerWidth < 768;
    const NODE_COUNT = isMobile ? 55 : 105;
    const MAX_DIST = isMobile ? 2.4 : 2.7;

    const nodePositions = new Float32Array(NODE_COUNT * 3);
    const nodeVelocities: THREE.Vector3[] = [];
    const nodeColors = new Float32Array(NODE_COUNT * 3);

    const colorViolet = new THREE.Color(0x8b5cf6);
    const colorCyan = new THREE.Color(0x22d3ee);
    const colorWhite = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < NODE_COUNT; i++) {
      nodePositions[i * 3] = (Math.random() - 0.5) * 18;
      nodePositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      nodePositions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;

      nodeVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.006,
          (Math.random() - 0.5) * 0.004
        )
      );

      const pick = Math.random();
      const c = pick < 0.45 ? colorViolet : pick < 0.85 ? colorCyan : colorWhite;
      nodeColors[i * 3] = c.r;
      nodeColors[i * 3 + 1] = c.g;
      nodeColors[i * 3 + 2] = c.b;
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodePositions, 3));
    nodeGeo.setAttribute("color", new THREE.BufferAttribute(nodeColors, 3));

    const nodeMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodesMesh = new THREE.Points(nodeGeo, nodeMat);
    rootGroup.add(nodesMesh);

    // Dynamic synaptic connection lines
    const maxSegments = (NODE_COUNT * (NODE_COUNT - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage)
    );
    lineGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage)
    );
    lineGeo.setDrawRange(0, 0);

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    rootGroup.add(linesMesh);

    // 3. Deep Space Ambient Data Dust
    const DUST_COUNT = isMobile ? 220 : 480;
    const dustPositions = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 28;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 4;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.032,
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustMesh = new THREE.Points(dustGeo, dustMat);
    rootGroup.add(dustMesh);

    // Mouse & Scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const handleMouseMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      if (window.innerWidth < 768) {
        coreGroup.position.set(0, 1.4, -2.5);
        coreGroup.scale.setScalar(0.75);
      } else {
        coreGroup.position.set(2.9, 0.15, -1.2);
        coreGroup.scale.setScalar(1);
      }
    };

    handleResize();
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth pointer interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      coreUniforms.uTime.value = elapsed;
      coreUniforms.uMouse.value.set(pointer.x, pointer.y);

      // Rotate Neural Core & Rings
      coreMesh.rotation.y = elapsed * 0.14 + pointer.x * 0.35;
      coreMesh.rotation.x = elapsed * 0.08 + pointer.y * 0.25;
      wireMesh.rotation.y = -elapsed * 0.09 + pointer.x * 0.2;
      wireMesh.rotation.z = elapsed * 0.06;
      ring1.rotation.z = elapsed * 0.16;
      ring2.rotation.y = -elapsed * 0.12;

      // Subtle scroll-linked depth drift
      coreGroup.position.y =
        (window.innerWidth < 768 ? 1.4 : 0.15) + scrollProgress * 4.2;
      rootGroup.rotation.y = pointer.x * 0.08;
      rootGroup.rotation.x = -pointer.y * 0.06;

      // Update Neural Constellation Nodes
      const posArr = nodeGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < NODE_COUNT; i++) {
        const idx = i * 3;
        posArr[idx] += nodeVelocities[i].x;
        posArr[idx + 1] += nodeVelocities[i].y;
        posArr[idx + 2] += nodeVelocities[i].z;

        // Soft bounds bounce
        if (posArr[idx] > 9.5 || posArr[idx] < -9.5) nodeVelocities[i].x *= -1;
        if (posArr[idx + 1] > 6 || posArr[idx + 1] < -6)
          nodeVelocities[i].y *= -1;
        if (posArr[idx + 2] > 2.2 || posArr[idx + 2] < -5.5)
          nodeVelocities[i].z *= -1;
      }
      nodeGeo.attributes.position.needsUpdate = true;

      // Recompute nearby synaptic connections
      let vertexIndex = 0;
      const linePosArr = lineGeo.attributes.position.array as Float32Array;
      const lineColArr = lineGeo.attributes.color.array as Float32Array;
      const maxDistSq = MAX_DIST * MAX_DIST;

      for (let i = 0; i < NODE_COUNT; i++) {
        const ix = posArr[i * 3];
        const iy = posArr[i * 3 + 1];
        const iz = posArr[i * 3 + 2];

        for (let j = i + 1; j < NODE_COUNT; j++) {
          const jx = posArr[j * 3];
          const jy = posArr[j * 3 + 1];
          const jz = posArr[j * 3 + 2];

          const dx = ix - jx;
          const dy = iy - jy;
          const dz = iz - jz;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < maxDistSq) {
            const strength = 1 - Math.sqrt(distSq) / MAX_DIST;
            const offset = vertexIndex * 3;

            linePosArr[offset] = ix;
            linePosArr[offset + 1] = iy;
            linePosArr[offset + 2] = iz;
            linePosArr[offset + 3] = jx;
            linePosArr[offset + 4] = jy;
            linePosArr[offset + 5] = jz;

            // Violet-to-cyan synaptic glow
            lineColArr[offset] = 0.55 * strength;
            lineColArr[offset + 1] = 0.36 * strength;
            lineColArr[offset + 2] = 0.96 * strength;
            lineColArr[offset + 3] = 0.13 * strength;
            lineColArr[offset + 4] = 0.83 * strength;
            lineColArr[offset + 5] = 0.93 * strength;

            vertexIndex += 2;
          }
        }
      }

      lineGeo.setDrawRange(0, vertexIndex);
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;

      dustMesh.rotation.y = elapsed * 0.015;
      dustMesh.position.y = scrollProgress * 2.0;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-95"
    />
  );
}

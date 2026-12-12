"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface SignalPulse {
  from: THREE.Vector3;
  to: THREE.Vector3;
  progress: number;
  speed: number;
  color: THREE.Color;
  targetNodeIdx: number;
}

export default function NeuralCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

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
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0.3, 12.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    // Build a true Multi-Layer Deep Neural Network topology in 3D space
    // 6 architectural layers: Input -> Hidden1 -> Attention -> Hidden2 -> Latent -> Output
    const isMobile = window.innerWidth < 768;
    const layerConfig = isMobile
      ? [6, 10, 12, 10, 8, 5]
      : [8, 14, 18, 16, 12, 7];

    // Rich multi-chromatic layer colors (Cyan -> Indigo -> Fuchsia -> Amber -> Emerald -> Rose)
    const layerPalette = [
      new THREE.Color("#22d3ee"), // Input: Neural Cyan
      new THREE.Color("#6366f1"), // Hidden 1: Electric Indigo
      new THREE.Color("#ec4899"), // Attention: Vibrant Fuchsia
      new THREE.Color("#f59e0b"), // Hidden 2: Solar Amber
      new THREE.Color("#10b981"), // Latent: Emerald Matrix
      new THREE.Color("#38bdf8"), // Output: Sky Cyan
    ];

    const nodes: {
      pos: THREE.Vector3;
      basePos: THREE.Vector3;
      layer: number;
      phase: number;
      activation: number;
      baseColor: THREE.Color;
    }[] = [];

    const layerNodeIndices: number[][] = [];
    const totalLayers = layerConfig.length;
    const xSpan = isMobile ? 11.5 : 19.5;

    for (let l = 0; l < totalLayers; l++) {
      const count = layerConfig[l];
      const layerX = (l / (totalLayers - 1) - 0.5) * xSpan;
      const indices: number[] = [];

      for (let i = 0; i < count; i++) {
        // Arrange each layer in a structured 3D elliptical ring + inner cluster
        const angle = (i / count) * Math.PI * 2 + l * 0.45;
        const radiusY = (isMobile ? 2.4 : 3.4) * (0.55 + 0.45 * ((i % 3) / 2));
        const radiusZ = (isMobile ? 1.8 : 2.8) * (0.5 + 0.5 * ((i % 2)));

        const y = Math.sin(angle) * radiusY + (Math.random() - 0.5) * 0.65;
        const z = Math.cos(angle) * radiusZ - 1.2 + (Math.random() - 0.5) * 0.6;
        const x = layerX + (Math.random() - 0.5) * 0.55;

        const basePos = new THREE.Vector3(x, y, z);
        indices.push(nodes.length);
        nodes.push({
          pos: basePos.clone(),
          basePos,
          layer: l,
          phase: Math.random() * Math.PI * 2,
          activation: 0.2,
          baseColor: layerPalette[l % layerPalette.length].clone(),
        });
      }
      layerNodeIndices.push(indices);
    }

    // Build sparse feed-forward + skip synaptic connections between adjacent layers
    const edges: { fromIdx: number; toIdx: number }[] = [];
    for (let l = 0; l < totalLayers - 1; l++) {
      const currentLayer = layerNodeIndices[l];
      const nextLayer = layerNodeIndices[l + 1];

      for (const fromIdx of currentLayer) {
        // Connect each neuron to 2-3 nearest/random neurons in next layer
        const connectionsPerNode = isMobile ? 2 : 3;
        const shuffled = [...nextLayer].sort(
          (a, b) =>
            nodes[fromIdx].basePos.distanceTo(nodes[a].basePos) -
            nodes[fromIdx].basePos.distanceTo(nodes[b].basePos) +
            (Math.random() - 0.5) * 3.2
        );
        for (let k = 0; k < Math.min(connectionsPerNode, shuffled.length); k++) {
          edges.push({ fromIdx, toIdx: shuffled[k] });
        }
      }
    }

    // 1. Neuron Nodes Geometry (Instanced / Points with glow texture)
    const createGlowTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
        grad.addColorStop(0, "rgba(255,255,255,1)");
        grad.addColorStop(0.28, "rgba(255,255,255,0.85)");
        grad.addColorStop(0.6, "rgba(255,255,255,0.22)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
      }
      const tex = new THREE.CanvasTexture(canvas);
      return tex;
    };
    const glowTex = createGlowTexture();

    const nodePositions = new Float32Array(nodes.length * 3);
    const nodeColors = new Float32Array(nodes.length * 3);
    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3).setUsage(THREE.DynamicDrawUsage)
    );
    nodeGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(nodeColors, 3).setUsage(THREE.DynamicDrawUsage)
    );

    const nodeMat = new THREE.PointsMaterial({
      size: isMobile ? 0.42 : 0.52,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    networkGroup.add(nodePoints);

    // 2. Synaptic Axon Connections
    const edgePositions = new Float32Array(edges.length * 6);
    const edgeColors = new Float32Array(edges.length * 6);
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(edgePositions, 3).setUsage(THREE.DynamicDrawUsage)
    );
    edgeGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(edgeColors, 3).setUsage(THREE.DynamicDrawUsage)
    );

    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    networkGroup.add(edgeLines);

    // 3. Live Forward-Propagation Signal Pulses (packets traveling along axons!)
    const PULSE_COUNT = isMobile ? 28 : 56;
    const pulses: SignalPulse[] = [];

    const spawnPulse = (): SignalPulse => {
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const fromNode = nodes[edge.fromIdx];
      const toNode = nodes[edge.toIdx];
      return {
        from: fromNode.pos,
        to: toNode.pos,
        progress: Math.random(),
        speed: 0.009 + Math.random() * 0.015,
        color: fromNode.baseColor.clone().lerp(toNode.baseColor, 0.5),
        targetNodeIdx: edge.toIdx,
      };
    };

    for (let i = 0; i < PULSE_COUNT; i++) {
      pulses.push(spawnPulse());
    }

    const pulsePositions = new Float32Array(PULSE_COUNT * 3);
    const pulseColors = new Float32Array(PULSE_COUNT * 3);
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(pulsePositions, 3).setUsage(THREE.DynamicDrawUsage)
    );
    pulseGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(pulseColors, 3).setUsage(THREE.DynamicDrawUsage)
    );

    const pulseMat = new THREE.PointsMaterial({
      size: isMobile ? 0.36 : 0.44,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    networkGroup.add(pulsePoints);

    // 4. Subtle Ambient Data Dust Field
    const DUST_COUNT = isMobile ? 160 : 340;
    const dustPositions = new Float32Array(DUST_COUNT * 3);
    const dustColors = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 32;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 4;
      const c = layerPalette[i % layerPalette.length];
      dustColors[i * 3] = c.r;
      dustColors[i * 3 + 1] = c.g;
      dustColors[i * 3 + 2] = c.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute("color", new THREE.BufferAttribute(dustColors, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.08,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustMesh = new THREE.Points(dustGeo, dustMat);
    scene.add(dustMesh);

    // Pointer & Scroll tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const onMouseMove = (e: MouseEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const tmpColor = new THREE.Color();
    const whiteColor = new THREE.Color(0xffffff);
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      // Smooth 3D fly-through perspective tied to mouse & scroll
      networkGroup.rotation.y = pointer.x * 0.22 + Math.sin(t * 0.14) * 0.1 + scrollProgress * 0.55;
      networkGroup.rotation.x = -pointer.y * 0.14 + Math.cos(t * 0.12) * 0.05;
      networkGroup.position.y = scrollProgress * 1.4 - 0.3;
      networkGroup.position.x = -pointer.x * 0.45;

      // Animate breathing neurons & activation decay
      const nPos = nodeGeo.attributes.position.array as Float32Array;
      const nCol = nodeGeo.attributes.color.array as Float32Array;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.pos.x = node.basePos.x + Math.sin(t * 0.7 + node.phase) * 0.16;
        node.pos.y = node.basePos.y + Math.cos(t * 0.8 + node.phase) * 0.18;
        node.pos.z = node.basePos.z + Math.sin(t * 0.6 + node.phase * 1.3) * 0.16;

        // Smooth decay of activation glow
        node.activation = Math.max(0.18, node.activation * 0.96);

        nPos[i * 3] = node.pos.x;
        nPos[i * 3 + 1] = node.pos.y;
        nPos[i * 3 + 2] = node.pos.z;

        tmpColor.copy(node.baseColor).lerp(whiteColor, node.activation * 0.65);
        nCol[i * 3] = tmpColor.r;
        nCol[i * 3 + 1] = tmpColor.g;
        nCol[i * 3 + 2] = tmpColor.b;
      }
      nodeGeo.attributes.position.needsUpdate = true;
      nodeGeo.attributes.color.needsUpdate = true;

      // Update synaptic lines to follow breathing nodes
      const ePos = edgeGeo.attributes.position.array as Float32Array;
      const eCol = edgeGeo.attributes.color.array as Float32Array;
      for (let i = 0; i < edges.length; i++) {
        const from = nodes[edges[i].fromIdx];
        const to = nodes[edges[i].toIdx];
        const idx = i * 6;

        ePos[idx] = from.pos.x;
        ePos[idx + 1] = from.pos.y;
        ePos[idx + 2] = from.pos.z;
        ePos[idx + 3] = to.pos.x;
        ePos[idx + 4] = to.pos.y;
        ePos[idx + 5] = to.pos.z;

        const boost = 0.45 + Math.max(from.activation, to.activation) * 0.55;
        eCol[idx] = from.baseColor.r * boost;
        eCol[idx + 1] = from.baseColor.g * boost;
        eCol[idx + 2] = from.baseColor.b * boost;
        eCol[idx + 3] = to.baseColor.r * boost;
        eCol[idx + 4] = to.baseColor.g * boost;
        eCol[idx + 5] = to.baseColor.b * boost;
      }
      edgeGeo.attributes.position.needsUpdate = true;
      edgeGeo.attributes.color.needsUpdate = true;

      // Advance forward-propagation signal pulses along edges
      const pPos = pulseGeo.attributes.position.array as Float32Array;
      const pCol = pulseGeo.attributes.color.array as Float32Array;

      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        pulse.progress += pulse.speed;

        if (pulse.progress >= 1) {
          // Fire activation on destination neuron!
          nodes[pulse.targetNodeIdx].activation = 1.0;

          // Chain signal forward to next layer if possible, else respawn
          const nextEdges = edges.filter(
            (e) => e.fromIdx === pulse.targetNodeIdx
          );
          if (nextEdges.length > 0) {
            const nextEdge =
              nextEdges[Math.floor(Math.random() * nextEdges.length)];
            pulse.from = nodes[nextEdge.fromIdx].pos;
            pulse.to = nodes[nextEdge.toIdx].pos;
            pulse.targetNodeIdx = nextEdge.toIdx;
            pulse.progress = 0;
            pulse.color = nodes[nextEdge.fromIdx].baseColor
              .clone()
              .lerp(nodes[nextEdge.toIdx].baseColor, 0.5);
          } else {
            pulses[i] = spawnPulse();
            pulses[i].progress = 0;
          }
        }

        const p = pulses[i];
        const x = THREE.MathUtils.lerp(p.from.x, p.to.x, p.progress);
        const y = THREE.MathUtils.lerp(p.from.y, p.to.y, p.progress);
        const z = THREE.MathUtils.lerp(p.from.z, p.to.z, p.progress);

        pPos[i * 3] = x;
        pPos[i * 3 + 1] = y;
        pPos[i * 3 + 2] = z;

        tmpColor.copy(p.color).lerp(whiteColor, 0.45);
        pCol[i * 3] = tmpColor.r;
        pCol[i * 3 + 1] = tmpColor.g;
        pCol[i * 3 + 2] = tmpColor.b;
      }
      pulseGeo.attributes.position.needsUpdate = true;
      pulseGeo.attributes.color.needsUpdate = true;

      dustMesh.rotation.y = t * 0.015;
      dustMesh.position.y = scrollProgress * 2.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      glowTex.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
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

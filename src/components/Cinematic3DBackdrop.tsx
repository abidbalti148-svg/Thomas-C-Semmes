import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PlayData } from '../types/story';

type AtmosphereKind = NonNullable<PlayData['heroAtmosphere']>;

interface Cinematic3DBackdropProps {
  imageSrc?: string;
  fallbackPoster?: string;
  primaryColor: string;
  secondaryColor: string;
  atmosphere?: AtmosphereKind;
  alt?: string;
}

// Pre-allocated math helpers outside render loop (zero GC churn)
const _colorA = new THREE.Color();
const _colorB = new THREE.Color();
const _dummy = new THREE.Object3D();
const _targetPos = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createProceduralGlowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.72)');
    grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.14)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function getAtmosphereMode(atmosphere?: AtmosphereKind): number {
  switch (atmosphere) {
    case 'rain-diner':
      return 1;
    case 'hurricane-swirl':
      return 2;
    case 'ufo-beam':
      return 3;
    case 'genie-mist':
      return 4;
    case 'ocean-tides':
      return 5;
    case 'hoa-radar':
      return 6;
    case 'stage-curtain':
    default:
      return 0;
  }
}

export const Cinematic3DBackdrop: React.FC<Cinematic3DBackdropProps> = ({
  imageSrc,
  fallbackPoster,
  primaryColor,
  secondaryColor,
  atmosphere = 'stage-curtain',
  alt = '3D scenic stage backdrop',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  const propsRef = useRef({
    imageSrc,
    primaryColor,
    secondaryColor,
    atmosphere,
  });
  propsRef.current = { imageSrc, primaryColor, secondaryColor, atmosphere };

  // Dynamic sync ref so scene transitions smoothly between plays without recreating WebGL context
  const sceneSyncRef = useRef<((next: typeof propsRef.current) => void) | null>(null);

  useEffect(() => {
    sceneSyncRef.current?.({
      imageSrc,
      primaryColor,
      secondaryColor,
      atmosphere,
    });
  }, [imageSrc, primaryColor, secondaryColor, atmosphere]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#040407');
    scene.fog = new THREE.FogExp2('#05050a', 0.032);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      100,
    );
    camera.position.set(0, 0.15, 8.6);

    // Mandatory Studio Environment Map for metallic & iridescent 3D stage accents
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm Key + Cool Hemisphere Fill + Accent Rim Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#b5d4ff', '#160d0a', 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff2d9', 1.65);
    keyLight.position.set(4.5, 6.0, 5.5);
    scene.add(keyLight);

    const accentPointLight = new THREE.PointLight(primaryColor, 3.8, 24, 1.4);
    accentPointLight.position.set(0, 2.8, 3.2);
    scene.add(accentPointLight);

    // Track disposable textures & objects
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures = new Map<string, THREE.Texture>();
    const glowTexture = createProceduralGlowTexture();

    // 1x1 dark placeholder texture before image uploads
    const placeholderData = new Uint8Array([10, 10, 16, 255]);
    const placeholderTex = new THREE.DataTexture(placeholderData, 1, 1);
    placeholderTex.colorSpace = THREE.SRGBColorSpace;
    placeholderTex.needsUpdate = true;

    // 1. Curved Panoramic 3D Scenic Stage Backdrop with interactive pointer spotlight & click ripple shader
    const stageWidth = 17.6;
    const stageHeight = 10.6;
    const backdropGeo = new THREE.PlaneGeometry(stageWidth, stageHeight, 44, 28);
    // Curve the plane slightly like a cinematic IMAX / theater cyclorama screen
    const posAttr = backdropGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const normX = x / (stageWidth * 0.5);
      posAttr.setZ(i, Math.pow(normX, 2) * 1.35 - 1.45);
    }
    backdropGeo.computeVertexNormals();

    _colorA.set(primaryColor);
    _colorB.set(secondaryColor);

    const backdropMat = new THREE.ShaderMaterial({
      uniforms: {
        uTex: { value: placeholderTex },
        uHasTex: { value: 0.0 },
        uTexAspect: { value: 16 / 9 },
        uPlaneAspect: { value: stageWidth / stageHeight },
        uTime: { value: 0 },
        uMode: { value: getAtmosphereMode(atmosphere) },
        uPrimary: { value: _colorA.clone() },
        uSecondary: { value: _colorB.clone() },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uRippleOrigin: { value: new THREE.Vector2(0.5, 0.5) },
        uRippleStrength: { value: 0.0 },
        uRippleProgress: { value: 0.0 },
        uScroll: { value: 0.0 },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uMode;
        uniform float uRippleStrength;
        uniform float uRippleProgress;
        uniform vec2 uRippleOrigin;
        uniform vec2 uPointer;

        varying vec2 vUv;
        varying float vGlow;

        void main() {
          vUv = uv;
          vec3 p = position;

          // Subtle physical cloth/atmosphere undulation depending on play mood
          float waveScale = (uMode == 5.0 || uMode == 2.0) ? 0.14 : 0.065;
          float waveFreq = (uMode == 2.0) ? 1.8 : 1.1;
          p.z += sin(p.x * waveFreq + uTime * 0.9) * cos(p.y * 0.8 + uTime * 0.6) * waveScale;

          // Interactive click wave displacement radiating across cyclorama
          float distToClick = distance(uv, uRippleOrigin);
          float ring = exp(-pow((distToClick - uRippleProgress * 1.35) * 9.0, 2.0));
          p.z += ring * uRippleStrength * 0.48;

          // Proximity subtle push near cursor spotlight
          float distToPointer = distance(uv, uPointer);
          float pointerLift = exp(-distToPointer * distToPointer * 7.5);
          p.z += pointerLift * 0.16;

          vGlow = pointerLift + ring * uRippleStrength * 1.4;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uTex;
        uniform float uHasTex;
        uniform float uTexAspect;
        uniform float uPlaneAspect;
        uniform float uTime;
        uniform float uMode;
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        uniform vec2 uPointer;
        uniform float uScroll;

        varying vec2 vUv;
        varying float vGlow;

        void main() {
          // Cover-fit UVs cleanly regardless of backdrop image aspect ratio
          vec2 uv = vUv;
          if (uTexAspect > uPlaneAspect) {
            float scale = uPlaneAspect / uTexAspect;
            uv.x = (uv.x - 0.5) * scale + 0.5;
          } else {
            float scale = uTexAspect / uPlaneAspect;
            uv.y = (uv.y - 0.5) * scale + 0.5;
          }

          vec3 texColor = texture2D(uTex, clamp(uv, 0.001, 0.999)).rgb;
          vec3 fallbackGrad = mix(uSecondary * 0.45, uPrimary * 0.55, 1.0 - vUv.y);
          vec3 base = mix(fallbackGrad, texColor, uHasTex);

          // Cinematic theater lighting + interactive cursor spotlight reveal
          float pointerSpot = exp(-distance(vUv, uPointer) * 2.5);
          vec3 lit = base * (0.58 + 0.42 * pointerSpot);

          // Subtle luminous edge from click ripple or atmosphere shimmer
          lit += uPrimary * (vGlow * 0.22);

          // Gentle vertical and radial editorial vignette for crystal-clear reading contrast
          float radial = distance(vUv, vec2(0.5, 0.45));
          float vignette = smoothstep(0.95, 0.22, radial);
          lit *= mix(0.44, 0.92, vignette);

          // Subtle horizon atmospheric tint deepening slightly on scroll
          float bottomFade = smoothstep(0.0, 0.35, vUv.y);
          lit = mix(uSecondary * 0.16, lit, mix(0.45, 1.0, bottomFade));
          lit *= (1.0 - clamp(uScroll * 0.18, 0.0, 0.22));

          gl_FragColor = vec4(lit, 1.0);
        }
      `,
    });

    const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    backdropMesh.position.set(0, 0, -2.1);
    scene.add(backdropMesh);

    // 2. Volumetric 3D Stage Spotlights (Left & Right Overhead Cones tracking cursor)
    const spotConeGeo = new THREE.CylinderGeometry(0.18, 3.6, 13.5, 28, 1, true);
    spotConeGeo.translate(0, -6.75, 0);

    const makeSpotMaterial = (colorHex: string) =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uColor: { value: new THREE.Color(colorHex) },
          uOpacity: { value: 0.14 },
          uTime: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vNormalView;
          varying vec3 vViewPos;
          void main() {
            vUv = uv;
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vViewPos = -mvPos.xyz;
            vNormalView = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uTime;
          varying vec2 vUv;
          varying vec3 vNormalView;
          varying vec3 vViewPos;
          void main() {
            vec3 viewDir = normalize(vViewPos);
            float fresnel = pow(abs(dot(vNormalView, viewDir)), 1.65);
            float verticalFade = smoothstep(0.0, 0.55, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
            float shimmer = 0.88 + 0.12 * sin(uTime * 1.4 + vUv.x * 12.0);
            float alpha = fresnel * verticalFade * uOpacity * shimmer;
            gl_FragColor = vec4(uColor, alpha);
          }
        `,
      });

    const spotMatLeft = makeSpotMaterial(primaryColor);
    const spotMatRight = makeSpotMaterial(secondaryColor);

    const spotLeft = new THREE.Mesh(spotConeGeo, spotMatLeft);
    spotLeft.position.set(-4.6, 5.4, -0.4);
    spotLeft.rotation.z = -0.34;
    scene.add(spotLeft);

    const spotRight = new THREE.Mesh(spotConeGeo, spotMatRight);
    spotRight.position.set(4.6, 5.4, -0.4);
    spotRight.rotation.z = 0.34;
    scene.add(spotRight);

    // 3. Multi-Part 3D Theatrical Rigging & Play-Atmosphere Sculptures (Framing Edges in 3D Depth)
    const stagePropGroup = new THREE.Group();
    scene.add(stagePropGroup);

    const brushedMetalMat = new THREE.MeshStandardMaterial({
      color: '#f3e4c9',
      metalness: 0.88,
      roughness: 0.2,
      transparent: true,
      opacity: 0.52,
    });
    const accentMetalMat = new THREE.MeshStandardMaterial({
      color: primaryColor,
      emissive: primaryColor,
      emissiveIntensity: 0.38,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 0.64,
    });
    const glassOrbMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      metalness: 0.15,
      roughness: 0.12,
      clearcoat: 1.0,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 0.45,
    });

    // Outer Proscenium Orbital Rings (3-part composite sculpture framing depth)
    const outerRingGeo = new THREE.TorusGeometry(4.8, 0.022, 16, 120);
    const innerRingGeo = new THREE.TorusGeometry(3.65, 0.016, 14, 100);
    const satelliteRingGeo = new THREE.TorusGeometry(0.48, 0.018, 12, 48);
    const orbGeo = new THREE.IcosahedronGeometry(0.14, 2);

    const outerRing = new THREE.Mesh(outerRingGeo, brushedMetalMat);
    outerRing.position.set(0, 0.1, -0.9);
    outerRing.rotation.x = 0.24;
    stagePropGroup.add(outerRing);

    const innerRing = new THREE.Mesh(innerRingGeo, accentMetalMat);
    innerRing.position.set(0, -0.1, -0.4);
    innerRing.rotation.x = -0.18;
    innerRing.rotation.y = 0.16;
    stagePropGroup.add(innerRing);

    // Flanking Interactive 3D Satellite Beacons (Left & Right 3-part assemblies)
    const leftBeacon = new THREE.Group();
    leftBeacon.position.set(-5.3, 1.85, 0.8);
    const leftBeaconRing = new THREE.Mesh(satelliteRingGeo, accentMetalMat);
    const leftBeaconCore = new THREE.Mesh(orbGeo, glassOrbMat);
    const leftBeaconTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.012, 10, 36),
      brushedMetalMat,
    );
    leftBeaconTrim.rotation.x = Math.PI / 2;
    leftBeacon.add(leftBeaconRing, leftBeaconCore, leftBeaconTrim);
    stagePropGroup.add(leftBeacon);

    const rightBeacon = new THREE.Group();
    rightBeacon.position.set(5.3, -1.35, 0.9);
    const rightBeaconRing = new THREE.Mesh(satelliteRingGeo, brushedMetalMat);
    const rightBeaconCore = new THREE.Mesh(orbGeo, accentMetalMat);
    const rightBeaconTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.012, 10, 36),
      glassOrbMat,
    );
    rightBeaconTrim.rotation.y = Math.PI / 2;
    rightBeacon.add(rightBeaconRing, rightBeaconCore, rightBeaconTrim);
    stagePropGroup.add(rightBeacon);

    // 4. Instanced 3D Atmospheric Particle Field (140 depth motes / rain / embers / stars)
    const PARTICLE_COUNT = 140;
    const particleGeo = new THREE.PlaneGeometry(0.24, 0.24);
    const particleMat = new THREE.MeshBasicMaterial({
      map: glowTexture,
      color: '#ffffff',
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, PARTICLE_COUNT);
    particleMesh.frustumCulled = false;

    const pBaseX = new Float32Array(PARTICLE_COUNT);
    const pBaseY = new Float32Array(PARTICLE_COUNT);
    const pBaseZ = new Float32Array(PARTICLE_COUNT);
    const pSpeed = new Float32Array(PARTICLE_COUNT);
    const pPhase = new Float32Array(PARTICLE_COUNT);
    const pScale = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pBaseX[i] = (Math.random() - 0.5) * 16;
      pBaseY[i] = (Math.random() - 0.5) * 10;
      pBaseZ[i] = -1.2 + Math.random() * 5.2;
      pSpeed[i] = 0.4 + Math.random() * 0.95;
      pPhase[i] = Math.random() * Math.PI * 2;
      pScale[i] = 0.45 + Math.random() * 1.15;

      const mixAmt = Math.random();
      _colorA.set(primaryColor).lerp(_colorB.set('#ffffff'), mixAmt * 0.65);
      particleMesh.setColorAt(i, _colorA);
    }
    if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;
    scene.add(particleMesh);

    // Helper to load & bind scenic texture cleanly
    const loadBackdropTexture = (src?: string) => {
      if (!src) {
        backdropMat.uniforms.uHasTex.value = 0.0;
        return;
      }
      const cached = loadedTextures.get(src);
      if (cached) {
        const img = cached.image as { width?: number; height?: number } | undefined;
        backdropMat.uniforms.uTex.value = cached;
        backdropMat.uniforms.uTexAspect.value =
          img?.width && img?.height ? img.width / img.height : 16 / 9;
        backdropMat.uniforms.uHasTex.value = 1.0;
        return;
      }
      textureLoader.load(
        src,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          tex.wrapS = THREE.ClampToEdgeWrapping;
          tex.wrapT = THREE.ClampToEdgeWrapping;
          loadedTextures.set(src, tex);
          if (propsRef.current.imageSrc === src) {
            const img = tex.image as { width?: number; height?: number } | undefined;
            backdropMat.uniforms.uTex.value = tex;
            backdropMat.uniforms.uTexAspect.value =
              img?.width && img?.height ? img.width / img.height : 16 / 9;
            backdropMat.uniforms.uHasTex.value = 1.0;
          }
        },
        undefined,
        () => {
          backdropMat.uniforms.uHasTex.value = 0.0;
        },
      );
    };

    loadBackdropTexture(propsRef.current.imageSrc);

    sceneSyncRef.current = (next) => {
      backdropMat.uniforms.uPrimary.value.set(next.primaryColor);
      backdropMat.uniforms.uSecondary.value.set(next.secondaryColor);
      backdropMat.uniforms.uMode.value = getAtmosphereMode(next.atmosphere);
      spotMatLeft.uniforms.uColor.value.set(next.primaryColor);
      spotMatRight.uniforms.uColor.value.set(next.secondaryColor);
      accentPointLight.color.set(next.primaryColor);
      accentMetalMat.color.set(next.primaryColor);
      accentMetalMat.emissive.set(next.primaryColor);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        _colorA.set(next.primaryColor).lerp(_colorB.set('#ffffff'), (i % 7) / 9);
        particleMesh.setColorAt(i, _colorA);
      }
      if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;

      loadBackdropTexture(next.imageSrc);
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    setWebglReady(true);

    // Interactive State Refs (Pointer + Scroll + Click Ripple)
    const pointer = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      uvX: 0.5,
      uvY: 0.5,
    };
    const scrollState = {
      target: 0,
      current: 0,
    };
    const rippleState = {
      active: false,
      progress: 0,
      strength: 0,
    };

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      pointer.targetX = nx;
      pointer.targetY = ny;
      pointer.uvX = e.clientX / Math.max(1, window.innerWidth);
      pointer.uvY = 1 - e.clientY / Math.max(1, window.innerHeight);
    };

    const onPointerDown = (e: PointerEvent) => {
      const ux = e.clientX / Math.max(1, window.innerWidth);
      const uy = 1 - e.clientY / Math.max(1, window.innerHeight);
      backdropMat.uniforms.uRippleOrigin.value.set(ux, uy);
      rippleState.active = true;
      rippleState.progress = 0;
      rippleState.strength = prefersReducedMotion ? 0.25 : 1.0;
    };

    const onScroll = () => {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollState.target = Math.min(1, Math.max(0, window.scrollY / docHeight));
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    // Render loop with mandatory software-WebGL afterDraw pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.getElapsedTime();
      const motionScale = prefersReducedMotion ? 0.15 : 1.0;

      // Silky-smooth exponential damping on pointer & scroll camera parallax
      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 5.2, dt);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 5.2, dt);
      scrollState.current = THREE.MathUtils.damp(scrollState.current, scrollState.target, 4.5, dt);

      // Update shader uniforms
      backdropMat.uniforms.uTime.value = elapsed * motionScale;
      backdropMat.uniforms.uPointer.value.x = THREE.MathUtils.damp(
        backdropMat.uniforms.uPointer.value.x,
        pointer.uvX,
        6.5,
        dt,
      );
      backdropMat.uniforms.uPointer.value.y = THREE.MathUtils.damp(
        backdropMat.uniforms.uPointer.value.y,
        pointer.uvY,
        6.5,
        dt,
      );
      backdropMat.uniforms.uScroll.value = scrollState.current;

      if (rippleState.active) {
        rippleState.progress += dt * 0.95;
        rippleState.strength = Math.max(0, rippleState.strength - dt * 0.85);
        if (rippleState.progress > 1.35 || rippleState.strength <= 0.01) {
          rippleState.active = false;
          rippleState.strength = 0;
        }
      }
      backdropMat.uniforms.uRippleProgress.value = rippleState.progress;
      backdropMat.uniforms.uRippleStrength.value = rippleState.strength;

      // 3D Camera interactive parallax + gentle scroll glide along theater depth
      camera.position.x = pointer.x * 0.65 * motionScale;
      camera.position.y =
        0.15 + pointer.y * 0.36 * motionScale - scrollState.current * 0.72 * motionScale;
      camera.position.z = 8.6 - scrollState.current * 0.85 * motionScale;
      _targetPos.set(pointer.x * 0.18, -scrollState.current * 0.35, -1.6);
      camera.lookAt(_targetPos);

      // Volumetric spotlights sweep & track pointer gracefully
      spotMatLeft.uniforms.uTime.value = elapsed;
      spotMatRight.uniforms.uTime.value = elapsed + 1.5;
      spotLeft.rotation.z =
        -0.34 + Math.sin(elapsed * 0.42 * motionScale) * 0.08 + pointer.x * 0.11;
      spotLeft.rotation.x = pointer.y * 0.08;
      spotRight.rotation.z =
        0.34 - Math.sin(elapsed * 0.38 * motionScale) * 0.08 + pointer.x * 0.11;
      spotRight.rotation.x = pointer.y * 0.08;

      accentPointLight.position.x = pointer.x * 3.4;
      accentPointLight.position.y = 2.2 + pointer.y * 1.4;

      // Rotate & float 3D proscenium rings + flanking beacons according to play atmosphere
      const atmMode = getAtmosphereMode(propsRef.current.atmosphere);
      const ringSpeed = atmMode === 2 ? 0.28 : atmMode === 6 ? 0.2 : 0.08;
      outerRing.rotation.z = elapsed * ringSpeed * motionScale;
      outerRing.rotation.y = pointer.x * 0.12;
      innerRing.rotation.z = -elapsed * ringSpeed * 1.4 * motionScale;
      innerRing.rotation.x = -0.18 + pointer.y * 0.1;

      leftBeacon.position.y = 1.85 + Math.sin(elapsed * 0.9 * motionScale) * 0.22;
      leftBeacon.rotation.y = elapsed * 0.55 * motionScale + pointer.x * 0.4;
      leftBeacon.rotation.x = elapsed * 0.32 * motionScale + pointer.y * 0.3;

      rightBeacon.position.y = -1.35 + Math.cos(elapsed * 0.85 * motionScale) * 0.24;
      rightBeacon.rotation.y = -elapsed * 0.48 * motionScale + pointer.x * 0.4;
      rightBeacon.rotation.z = elapsed * 0.28 * motionScale;

      // Update 140 3D atmospheric instanced particles (mode-aware motion!)
      const rippleBoost = 1 + rippleState.strength * 1.4;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const phase = pPhase[i];
        const spd = pSpeed[i] * motionScale * rippleBoost;
        let x = pBaseX[i];
        let y = pBaseY[i];
        const z = pBaseZ[i];
        let sx = pScale[i];
        let sy = pScale[i];

        if (atmMode === 1) {
          // rain-diner: diagonal rain streaks
          const fall = ((elapsed * spd * 3.8 + phase) % 10.5) - 5.25;
          y = -fall;
          x = ((pBaseX[i] - fall * 0.28 + 8) % 16) - 8;
          sx = pScale[i] * 0.22;
          sy = pScale[i] * 1.8;
        } else if (atmMode === 2) {
          // hurricane-swirl: vortex orbit in depth
          const angle = elapsed * spd * 0.75 + phase;
          const radius = 2.2 + (i % 9) * 0.55;
          x = Math.cos(angle) * radius * 1.35;
          y = Math.sin(angle) * radius * 0.75;
        } else if (atmMode === 3) {
          // ufo-beam: upward tractor beam levitation
          const rise = ((elapsed * spd * 1.15 + phase) % 10) - 5;
          y = rise;
          x = pBaseX[i] * 0.68 + Math.sin(elapsed * 1.2 + phase) * 0.45;
        } else if (atmMode === 5) {
          // ocean-tides: gentle coastal sea-spray swells
          x = pBaseX[i] + Math.sin(elapsed * 0.55 + phase) * 0.9;
          y = pBaseY[i] * 0.75 + Math.cos(elapsed * 0.8 + pBaseX[i] * 0.4) * 0.55;
        } else if (atmMode === 6) {
          // hoa-radar: pulsed ring expansion
          const radial = ((elapsed * spd * 0.7 + phase) % 6.2) + 0.8;
          x = Math.cos(phase * 3.1) * radial * 1.3;
          y = Math.sin(phase * 3.1) * radial * 0.8;
        } else {
          // genie-mist / stage-curtain: ascending luminous motes
          const driftY = ((elapsed * spd * 0.55 + phase) % 10) - 5;
          y = driftY;
          x = pBaseX[i] + Math.sin(elapsed * 0.6 + phase) * 0.5;
        }

        // Subtle interactive pointer repulsion / swirl
        x += pointer.x * (z + 2.0) * 0.16;
        y += pointer.y * (z + 2.0) * 0.12 - scrollState.current * 1.2;

        _dummy.position.set(x, y, z);
        _dummy.scale.set(sx, sy, 1);
        _dummy.rotation.z = atmMode === 1 ? -0.26 : 0;
        _dummy.updateMatrix();
        particleMesh.setMatrixAt(i, _dummy.matrix);
      }
      particleMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      sceneSyncRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      backdropGeo.dispose();
      backdropMat.dispose();
      spotConeGeo.dispose();
      spotMatLeft.dispose();
      spotMatRight.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      satelliteRingGeo.dispose();
      orbGeo.dispose();
      brushedMetalMat.dispose();
      accentMetalMat.dispose();
      glassOrbMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      glowTexture.dispose();
      placeholderTex.dispose();
      envTarget.dispose();
      loadedTextures.forEach((tex) => tex.dispose());
      loadedTextures.clear();

      renderer.dispose();
      container.innerHTML = '';
    };
  }, []);

  const fallbackImg = imageSrc ?? fallbackPoster;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-black">
      {/* Instant zero-flash CSS backdrop shown before/if WebGL initializes */}
      {!webglReady && fallbackImg && (
        <img
          src={fallbackImg}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
      )}

      {/* Isolated Three.js WebGL Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Editorial reading scrim guaranteeing >=4.5:1 foreground contrast over 3D scene */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.22) 42%, rgba(0,0,0,0.68) 100%)',
        }}
      />
    </div>
  );
};

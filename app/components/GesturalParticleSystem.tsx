'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import * as THREE from 'three';
import { FilesetResolver, HandLandmarker, HandLandmarkerResult } from '@mediapipe/tasks-vision';
import styles from './GesturalParticleSystem.module.css';

const PARTICLE_COUNT = 35000;

interface Config {
    baseColor: THREE.Color;
    colorMode: 'solid' | 'rainbow' | 'sunset' | 'ocean' | 'chakra' | 'calm' | 'forest';
    shape: 'heart' | 'saturn' | 'flower' | 'buddha' | 'fireworks' | 'sphere' | 'circle' | 'square' | 'star' | 'cloud' | 'cloud2' | 'lotus' | 'spiral' | 'om';
    handTension: number;
    handDistance: number;
    particleSize: number;
}

interface MeditationPreset {
    name: string;
    description: string;
    shape: Config['shape'];
    colorMode: Config['colorMode'];
    breathingPattern: BreathingPattern;
    duration: number; // in seconds
    icon: string;
}

interface BreathingPattern {
    inhale: number;
    hold1: number;
    exhale: number;
    hold2: number;
}

interface SessionStats {
    startTime: number;
    duration: number;
    breathCycles: number;
    focusScore: number;
}

export default function GesturalParticleSystem() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [status, setStatus] = useState('WAITING FOR CAMERA');
    const [isActive, setIsActive] = useState(false);
    const [helpVisible, setHelpVisible] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [colorPickerValue, setColorPickerValue] = useState('#00ff88');
    const [solidColorVisible, setSolidColorVisible] = useState(true);

    // Meditation & Focus States
    const [meditationMode, setMeditationMode] = useState(false);
    const [breathingGuideActive, setBreathingGuideActive] = useState(false);
    const [currentPreset, setCurrentPreset] = useState<MeditationPreset | null>(null);
    const [sessionActive, setSessionActive] = useState(false);
    const [sessionStats, setSessionStats] = useState<SessionStats>({
        startTime: 0,
        duration: 0,
        breathCycles: 0,
        focusScore: 100
    });
    const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2'>('inhale');
    const [breathProgress, setBreathProgress] = useState(0);
    const [showPresets, setShowPresets] = useState(false);

    // Ambient Soundscape States
    const [soundscapeEnabled, setSoundscapeEnabled] = useState(false);
    const [currentSound, setCurrentSound] = useState<string>('ocean');
    const [soundVolume, setSoundVolume] = useState(0.5);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const pointsRef = useRef<THREE.Points | null>(null);
    const materialRef = useRef<THREE.ShaderMaterial | null>(null);
    const geometryRef = useRef<THREE.BufferGeometry | null>(null);
    const clockRef = useRef<THREE.Clock>(new THREE.Clock());
    const handLandmarkerRef = useRef<HandLandmarker | undefined>(undefined);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const recordedChunksRef = useRef<Blob[]>([]);
    const lastVideoTimeRef = useRef(-1);
    const animationFrameRef = useRef<number | null>(null);

    const configRef = useRef<Config>({
        baseColor: new THREE.Color('#00ff88'),
        colorMode: 'solid',
        shape: 'heart',
        handTension: 0,
        handDistance: 1,
        particleSize: 1.0,
    });

    const positionsRef = useRef(new Float32Array(PARTICLE_COUNT * 3));
    const targetPositionsRef = useRef(new Float32Array(PARTICLE_COUNT * 3));
    const randomnessRef = useRef(new Float32Array(PARTICLE_COUNT * 3));
    const colorsRef = useRef(new Float32Array(PARTICLE_COUNT * 3));

    // Meditation Presets (unchanged)
    const meditationPresets: MeditationPreset[] = [
        {
            name: "Children's Focus",
            description: "Gentle breathing for kids (4-4-4-4)",
            shape: 'heart',
            colorMode: 'rainbow',
            breathingPattern: { inhale: 4, hold1: 4, exhale: 4, hold2: 4 },
            duration: 300, // 5 minutes
            icon: 'child_care'
        },
        {
            name: "Yoga Breathing",
            description: "Classic pranayama (4-7-8)",
            shape: 'lotus',
            colorMode: 'chakra',
            breathingPattern: { inhale: 4, hold1: 7, exhale: 8, hold2: 0 },
            duration: 600, // 10 minutes
            icon: 'self_improvement'
        },
        {
            name: "Deep Meditation",
            description: "Extended breath (6-6-6-6)",
            shape: 'buddha',
            colorMode: 'calm',
            breathingPattern: { inhale: 6, hold1: 6, exhale: 6, hold2: 6 },
            duration: 900, // 15 minutes
            icon: 'spa'
        },
        {
            name: "Calm Ocean",
            description: "Wave-like breathing (5-2-5-2)",
            shape: 'spiral',
            colorMode: 'ocean',
            breathingPattern: { inhale: 5, hold1: 2, exhale: 5, hold2: 2 },
            duration: 480, // 8 minutes
            icon: 'waves'
        },
        {
            name: "Forest Bathing",
            description: "Natural rhythm (5-5-5-5)",
            shape: 'flower',
            colorMode: 'forest',
            breathingPattern: { inhale: 5, hold1: 5, exhale: 5, hold2: 5 },
            duration: 720, // 12 minutes
            icon: 'nature'
        }
    ];

    // Ambient Soundscapes (unchanged)
    const soundscapes = [
        {
            name: 'Ocean Waves',
            id: 'ocean',
            url: 'https://assets.mixkit.co/active_storage/sfx/2393/2393-preview.mp3', // Ocean waves
            icon: 'waves',
            description: 'Calming ocean sounds'
        },
        {
            name: 'Rain',
            id: 'rain',
            url: 'https://assets.mixkit.co/active_storage/sfx/2390/2390-preview.mp3', // Rain sounds
            icon: 'water_drop',
            description: 'Gentle rainfall'
        },
        {
            name: 'Forest',
            id: 'forest',
            url: 'https://assets.mixkit.co/active_storage/sfx/513/513-preview.mp3', // Forest birds
            icon: 'nature',
            description: 'Forest ambience'
        },
        {
            name: 'Meditation Bells',
            id: 'bells',
            url: 'https://assets.mixkit.co/active_storage/sfx/2417/2417-preview.mp3', // Tibetan bells
            icon: 'notifications',
            description: 'Tibetan singing bowls'
        },
        {
            name: 'White Noise',
            id: 'whitenoise',
            url: 'https://assets.mixkit.co/active_storage/sfx/2398/2398-preview.mp3', // White noise
            icon: 'air',
            description: 'Pure white noise'
        },
        {
            name: 'Silence',
            id: 'none',
            url: '',
            icon: 'volume_off',
            description: 'No sound'
        }
    ];

    // Initialize Three.js scene
    useEffect(() => {
        if (!canvasRef.current) return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050505, 0.02);
        sceneRef.current = scene;

        const camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            100
        );
        camera.position.z = 8;
        cameraRef.current = camera;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvasRef.current,
            antialias: true,
            alpha: true,
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        rendererRef.current = renderer;

        const geometry = new THREE.BufferGeometry();
        geometryRef.current = geometry;

        const positions = positionsRef.current;
        const targetPositions = targetPositionsRef.current;
        const randomness = randomnessRef.current;
        const colors = colorsRef.current;

        // Initialize particle data
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

            randomness[i * 3] = Math.random() - 0.5;
            randomness[i * 3 + 1] = Math.random() - 0.5;
            randomness[i * 3 + 2] = Math.random() - 0.5;

            colors[i * 3] = 1;
            colors[i * 3 + 1] = 1;
            colors[i * 3 + 2] = 1;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('target', new THREE.BufferAttribute(targetPositions, 3));
        geometry.setAttribute('random', new THREE.BufferAttribute(randomness, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uGlobalColor: { value: new THREE.Vector3(configRef.current.baseColor.r, configRef.current.baseColor.g, configRef.current.baseColor.b) },
                uMixRatio: { value: 0.0 },
                uTension: { value: 0 },
                uScale: { value: 1.0 },
                uParticleSize: { value: 1.0 },
                uPixelRatio: { value: renderer.getPixelRatio() },
                uHandPos: { value: new THREE.Vector3(0, 0, 0) },
                uInteractionRadius: { value: 2.0 },
                uIsInteracting: { value: 0.0 },
            },
            vertexShader: `
        uniform float uTime;
        uniform float uTension;
        uniform float uScale;
        uniform float uParticleSize;
        uniform float uPixelRatio;
        uniform vec3 uHandPos;
        uniform float uInteractionRadius;
        uniform float uIsInteracting;
        attribute vec3 random;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          vColor = color;
          vec3 pos = position;

          float breathe = sin(uTime * 1.5 + random.x * 5.0) * 0.1;
          float spread = (1.0 - uTension) * (2.0 + breathe);
          pos += random * spread;

          float dist = length(pos - uHandPos);
          if (dist < uInteractionRadius && uIsInteracting > 0.5) {
            vec3 dir = normalize(pos - uHandPos);
            float force = (1.0 - dist / uInteractionRadius);
            pos += dir * force * 3.0;
          }
          pos *= uScale;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = (35.0 * uPixelRatio * uParticleSize) / -mvPosition.z;
          vAlpha = smoothstep(15.0, 4.0, -mvPosition.z);
        }
      `,
            fragmentShader: `
        uniform vec3 uGlobalColor;
        uniform float uMixRatio;
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          vec2 uv = gl_PointCoord.xy - 0.5;
          float r = length(uv);
          if (r > 0.5) discard;
          
          float glow = 1.0 - (r * 2.0);
          glow = pow(glow, 2.0);
          vec3 finalColor = mix(vColor, uGlobalColor, uMixRatio);
          gl_FragColor = vec4(finalColor, vAlpha * glow);
        }
      `,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
        });
        materialRef.current = material;

        const points = new THREE.Points(geometry, material);
        scene.add(points);
        pointsRef.current = points;

        generateShape('heart');
        updateColors();

        const handleResize = () => {
            if (!cameraRef.current || !rendererRef.current || !materialRef.current) return;
            cameraRef.current.aspect = window.innerWidth / window.innerHeight;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(window.innerWidth, window.innerHeight);
            materialRef.current.uniforms.uPixelRatio.value = rendererRef.current.getPixelRatio();
        };

        window.addEventListener('resize', handleResize);

        setupMediaPipe();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
            try {
                geometry.dispose();
                material.dispose();
                renderer.dispose();
            } catch (err) {
                // ignore disposal errors during dev hot reload
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const generateShape = (type: Config['shape']) => {
        const arr = targetPositionsRef.current;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const idx = i * 3;
            let x: number, y: number, z: number;

            if (type === 'heart') {
                const u = Math.random() * Math.PI;
                const v = Math.random() * Math.PI * 2;
                const s = 0.25;
                x = s * 16 * Math.pow(Math.sin(u), 3) * Math.sin(v);
                y = s * (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u));
                z = s * 16 * Math.pow(Math.sin(u), 3) * Math.cos(v);
            } else if (type === 'sphere' || type === 'fireworks') {
                const phi = Math.acos(-1 + (2 * i) / PARTICLE_COUNT);
                const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi;
                const r = type === 'fireworks' ? 5 : 3;
                x = r * Math.cos(theta) * Math.sin(phi);
                y = r * Math.sin(theta) * Math.sin(phi);
                z = r * Math.cos(phi);
            } else if (type === 'saturn') {
                const r1 = Math.random();
                if (r1 > 0.3) {
                    const phi = Math.acos(-1 + 2 * Math.random() - 1);
                    const theta = Math.random() * Math.PI * 2;
                    const r = 2.5;
                    x = r * Math.cos(theta) * Math.sin(phi);
                    y = r * Math.sin(theta) * Math.sin(phi);
                    z = r * Math.cos(phi);
                } else {
                    const angle = Math.random() * Math.PI * 2;
                    const dist = 3.5 + Math.random() * 2.0;
                    x = Math.cos(angle) * dist;
                    z = Math.sin(angle) * dist;
                    y = (Math.random() - 0.5) * 0.2;
                    const tilt = 0.4;
                    const yt = y * Math.cos(tilt) - z * Math.sin(tilt);
                    const zt = y * Math.sin(tilt) + z * Math.cos(tilt);
                    y = yt;
                    z = zt;
                }
            } else if (type === 'flower') {
                const theta = i * 2.39996;
                const r = 0.1 * Math.sqrt(i);
                x = r * Math.cos(theta);
                z = r * Math.sin(theta);
                y = Math.sqrt(Math.max(0, 16 - x * x - z * z)) - 2;
            } else if (type === 'buddha') {
                const r = Math.random();
                if (r < 0.2) {
                    const phi = Math.random() * Math.PI;
                    const theta = Math.random() * Math.PI * 2;
                    const rad = 0.8;
                    x = rad * Math.sin(phi) * Math.cos(theta);
                    y = rad * Math.sin(phi) * Math.sin(theta) + 2.0;
                    z = rad * Math.cos(phi);
                } else if (r < 0.6) {
                    const h = (Math.random() - 0.5) * 2.5;
                    const theta = Math.random() * Math.PI * 2;
                    const width = 1.5 * (1 - (h + 1.25) / 3.5);
                    x = width * Math.cos(theta);
                    z = width * Math.sin(theta);
                    y = h;
                } else {
                    const angle = Math.random() * Math.PI * 2;
                    const dist = Math.random() * 2.5;
                    x = dist * Math.cos(angle);
                    z = dist * Math.sin(angle);
                    y = -1.5 + Math.random() * 0.5;
                }
            } else if (type === 'lotus') {
                const layer = Math.floor(Math.random() * 3);
                const petalCount = 8 + layer * 4;
                const angle = (i % petalCount) * (Math.PI * 2 / petalCount);
                const petalPhase = Math.sin(angle * petalCount / 2);
                const radius = 1.5 + layer * 0.8 + petalPhase * 0.5;
                x = radius * Math.cos(angle);
                z = radius * Math.sin(angle);
                y = -layer * 0.3 + Math.abs(petalPhase) * 0.5;
            } else if (type === 'spiral') {
                const theta = i * 0.1;
                const r = 0.05 * Math.sqrt(i);
                x = r * Math.cos(theta);
                y = (i / PARTICLE_COUNT) * 6 - 3;
                z = r * Math.sin(theta);
            } else if (type === 'om') {
                const particlesPerSegment = PARTICLE_COUNT / 6;
                const segmentIndex = Math.floor(i / particlesPerSegment);
                const localT = (i % particlesPerSegment) / particlesPerSegment;

                if (segmentIndex === 0) {
                    const angle = localT * Math.PI * 1.3 + Math.PI * 0.85;
                    const radius = 1.0 + Math.sin(localT * Math.PI) * 0.2;
                    x = -1.8 + radius * Math.cos(angle);
                    y = 1.3 + radius * Math.sin(angle) * 0.9;
                    z = (Math.random() - 0.5) * 0.2;
                } else if (segmentIndex === 1) {
                    const angle = localT * Math.PI * 1.4 + Math.PI;
                    const radius = 1.2 + Math.sin(localT * Math.PI * 2) * 0.15;
                    x = -1.5 + radius * Math.cos(angle);
                    y = -0.3 + radius * Math.sin(angle) * 0.85;
                    z = (Math.random() - 0.5) * 0.2;
                } else if (segmentIndex === 2) {
                    const angle = localT * Math.PI * 1.5 + Math.PI * 0.3;
                    const radius = 0.9 + localT * 0.4;
                    x = -0.5 + radius * Math.cos(angle) * 0.8;
                    y = 0.5 + radius * Math.sin(angle) * 1.3;
                    z = (Math.random() - 0.5) * 0.2;
                } else if (segmentIndex === 3) {
                    const angle = localT * Math.PI * 1.6 + Math.PI * 0.2;
                    const radius = 1.8 + Math.sin(localT * Math.PI * 2) * 0.2;
                    x = 0.8 + radius * Math.cos(angle) * 0.65;
                    y = 0.0 + radius * Math.sin(angle) * 1.1;
                    z = (Math.random() - 0.5) * 0.2;
                } else if (segmentIndex === 4) {
                    const angle = localT * Math.PI * 0.9 + Math.PI * 0.05;
                    const radius = 2.2;
                    x = 0.2 + radius * Math.cos(angle);
                    y = 1.8 + radius * Math.sin(angle) * 0.4;
                    z = (Math.random() - 0.5) * 0.2;
                } else {
                    const angle = Math.random() * Math.PI * 2;
                    const radius = Math.random() * 0.25;
                    x = 1.0 + radius * Math.cos(angle);
                    y = 2.3 + radius * Math.sin(angle);
                    z = (Math.random() - 0.5) * 0.15;
                }
            } else {
                x = 0;
                y = 0;
                z = 0;
            }
            arr[idx] = x;
            arr[idx + 1] = y;
            arr[idx + 2] = z;
        }
    };

    const updateColors = () => {
        if (!geometryRef.current) return;
        // types: BufferAttribute exists on geometry.attributes
        const colorAttr = (geometryRef.current.attributes as any).color as THREE.BufferAttribute;
        const pos = targetPositionsRef.current;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const idx = i * 3;
            const px = pos[idx];
            const py = pos[idx + 1];

            const c = new THREE.Color();

            if (configRef.current.colorMode === 'rainbow') {
                const hue = (px + 5) / 10 + (py + 5) / 10;
                c.setHSL(hue % 1, 0.8, 0.5);
            } else if (configRef.current.colorMode === 'sunset') {
                const t = (py + 3) / 6;
                c.setHSL(0.8 - t * 0.7, 1.0, 0.5);
                if (t > 0.5) c.setRGB(1.0, 0.6, 0.2);
                else c.setRGB(0.5, 0.0, 0.8);
            } else if (configRef.current.colorMode === 'ocean') {
                const t = (py + 3) / 6;
                c.setRGB(0.0, t * 0.8 + 0.2, 1.0 - t * 0.5);
            } else if (configRef.current.colorMode === 'chakra') {
                const chakraColors = [
                    [0.8, 0.0, 0.0],
                    [1.0, 0.5, 0.0],
                    [1.0, 1.0, 0.0],
                    [0.0, 0.8, 0.0],
                    [0.0, 0.6, 1.0],
                    [0.3, 0.0, 0.8],
                    [0.6, 0.0, 1.0]
                ];
                const chakraIndex = Math.floor(((py + 3) / 6) * 7) % 7;
                const chakra = chakraColors[chakraIndex];
                c.setRGB(chakra[0], chakra[1], chakra[2]);
            } else if (configRef.current.colorMode === 'calm') {
                const t = (px + 5) / 10;
                c.setHSL(0.55 + t * 0.15, 0.6, 0.6);
            } else if (configRef.current.colorMode === 'forest') {
                const t = (py + 3) / 6;
                const hue = 0.25 + t * 0.15;
                c.setHSL(hue, 0.7, 0.4 + t * 0.2);
            }

            colorAttr.setXYZ(i, c.r, c.g, c.b);
        }
        colorAttr.needsUpdate = true;
    };

    const setupMediaPipe = async () => {
        try {
            const vision = await FilesetResolver.forVisionTasks(
                'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm'
            );
            handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
                baseOptions: {
                    modelAssetPath:
                        'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
                    delegate: 'GPU',
                },
                runningMode: 'VIDEO',
                numHands: 2,
            });

            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                // start prediction loop when video is ready
                videoRef.current.addEventListener('loadeddata', () => {
                    // make sure we start a loop even if predictWebcam is async
                    predictWebcam();
                });
            }

            setStatus('SYSTEM ACTIVE');
            setIsActive(true);
            setIsLoading(false);
        } catch (e) {
            console.error(e);
            alert('Camera access required for interaction.');
            setIsLoading(false);
        }
    };

    // make this async to await detectForVideo if it returns a promise
    const predictWebcam = async () => {
        // schedule next frame at the end (so errors don't stop loop)
        try {
            const startTimeMs = performance.now();
            if (
                videoRef.current &&
                lastVideoTimeRef.current !== videoRef.current.currentTime &&
                handLandmarkerRef.current
            ) {
                lastVideoTimeRef.current = videoRef.current.currentTime;

                // detectForVideo may be sync or async depending on SDK version -> await safely
                try {
                    // @ts-ignore - we don't know exact typing across versions
                    const maybePromise = handLandmarkerRef.current.detectForVideo(videoRef.current, startTimeMs);
                    const results: HandLandmarkerResult =
                        (maybePromise && typeof (maybePromise as unknown as Promise<any>).then === 'function')
                            ? await (maybePromise as unknown as Promise<HandLandmarkerResult>)
                            : (maybePromise as HandLandmarkerResult);

                    if (results && (results as any).landmarks) {
                        processHandData(results);
                    }
                } catch (innerErr) {
                    // log and continue
                    console.warn('HandLandmarker detect error:', innerErr);
                }
            }
        } catch (err) {
            console.error('predictWebcam failed:', err);
        } finally {
            requestAnimationFrame(predictWebcam);
        }
    };

    const processHandData = (results: HandLandmarkerResult) => {
        if (results.landmarks && results.landmarks.length > 0) {
            let totalOpenness = 0;
            const handCount = results.landmarks.length;
            let handDistance = 1;
            let pinchDistance: number | null = null;

            if (handCount === 2) {
                const h1 = results.landmarks[0][0];
                const h2 = results.landmarks[1][0];
                const dist = Math.sqrt(Math.pow(h1.x - h2.x, 2) + Math.pow(h1.y - h2.y, 2));
                handDistance = Math.max(0.5, Math.min(3.0, dist * 3.5));
            }

            results.landmarks.forEach((hand) => {
                const wrist = hand[0];
                const tips = [8, 12, 16, 20];
                let avgDist = 0;
                tips.forEach((idx) => {
                    const tip = hand[idx];
                    avgDist += Math.sqrt(
                        Math.pow(tip.x - wrist.x, 2) +
                        Math.pow(tip.y - wrist.y, 2) +
                        Math.pow(tip.z - wrist.z, 2)
                    );
                });
                avgDist /= 4;
                const openness = (avgDist - 0.15) / 0.2;
                totalOpenness += Math.max(0, Math.min(1, openness));

                const thumbTip = hand[4];
                const indexTip = hand[8];
                const pinchDist = Math.sqrt(
                    Math.pow(thumbTip.x - indexTip.x, 2) +
                    Math.pow(thumbTip.y - indexTip.y, 2) +
                    Math.pow(thumbTip.z - indexTip.z, 2)
                );

                if (pinchDistance === null || pinchDist < pinchDistance!) {
                    pinchDistance = pinchDist;
                }
            });

            const targetTension = 1.0 - totalOpenness / handCount;
            configRef.current.handTension += (targetTension - configRef.current.handTension) * 0.1;
            configRef.current.handDistance += (handDistance - configRef.current.handDistance) * 0.1;

            if (pinchDistance !== null) {
                const targetSize = Math.max(0.3, Math.min(2.0, ((pinchDistance - 0.02) / 0.13) * 1.7 + 0.3));
                configRef.current.particleSize += (targetSize - configRef.current.particleSize) * 0.15;
            }
        } else {
            configRef.current.handTension += (0 - configRef.current.handTension) * 0.05;
            configRef.current.handDistance += (1 - configRef.current.handDistance) * 0.05;
            configRef.current.particleSize += (1.0 - configRef.current.particleSize) * 0.05;
        }
    };

    const animate = () => {
        animationFrameRef.current = requestAnimationFrame(animate);
        if (!geometryRef.current || !materialRef.current || !pointsRef.current || !rendererRef.current || !sceneRef.current || !cameraRef.current) return;

        const time = clockRef.current.getElapsedTime();

        const posAttr = geometryRef.current.attributes.position;
        const currentPos = posAttr.array as Float32Array;
        const lerpSpeed = 0.05;

        for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
            currentPos[i] += (targetPositionsRef.current[i] - currentPos[i]) * lerpSpeed;
        }
        posAttr.needsUpdate = true;

        if (pointsRef.current) {
            pointsRef.current.rotation.y = time * 0.1;
            pointsRef.current.rotation.z = Math.sin(time * 0.2) * 0.05;
        }

        materialRef.current.uniforms.uTime.value = time;
        materialRef.current.uniforms.uTension.value = configRef.current.handTension;
        materialRef.current.uniforms.uScale.value = configRef.current.handDistance;
        materialRef.current.uniforms.uParticleSize.value = configRef.current.particleSize;

        rendererRef.current.render(sceneRef.current, cameraRef.current);
    };

    const handleSetShape = (shapeType: Config['shape']) => {
        configRef.current.shape = shapeType;
        generateShape(shapeType);
        updateColors();
    };

    const handleSetColorMode = (mode: Config['colorMode']) => {
        configRef.current.colorMode = mode;

        if (mode === 'solid') {
            setSolidColorVisible(true);
            if (materialRef.current) {
                materialRef.current.uniforms.uMixRatio.value = 1.0;
            }
        } else {
            setSolidColorVisible(false);
            if (materialRef.current) {
                materialRef.current.uniforms.uMixRatio.value = 0.0;
            }
            updateColors();
        }
    };

    const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setColorPickerValue(value);
        configRef.current.baseColor = new THREE.Color(value);
        if (materialRef.current) {
            materialRef.current.uniforms.uGlobalColor.value = new THREE.Vector3(configRef.current.baseColor.r, configRef.current.baseColor.g, configRef.current.baseColor.b);
        }
    };

    // Meditation Session Management (unchanged)
    const startMeditationPreset = (preset: MeditationPreset) => {
        setCurrentPreset(preset);
        setMeditationMode(true);
        setBreathingGuideActive(true);
        setSessionActive(true);
        setSessionStats({
            startTime: Date.now(),
            duration: 0,
            breathCycles: 0,
            focusScore: 100
        });
        setBreathPhase('inhale');
        setBreathProgress(0);

        // Apply preset configuration
        handleSetShape(preset.shape);
        handleSetColorMode(preset.colorMode);

        showNotification(`${preset.name} started`, 'success');
    };

    const stopMeditationSession = () => {
        setSessionActive(false);
        setBreathingGuideActive(false);
        const duration = Math.floor((Date.now() - sessionStats.startTime) / 1000);
        showNotification(
            `Session complete! Duration: ${Math.floor(duration / 60)}m ${duration % 60}s, Breaths: ${sessionStats.breathCycles}`,
            'success'
        );
    };

    const toggleBreathingGuide = () => {
        setBreathingGuideActive(!breathingGuideActive);
        if (!breathingGuideActive) {
            setBreathPhase('inhale');
            setBreathProgress(0);
        }
    };

    // Ambient Soundscape Controls (unchanged)
    const toggleSoundscape = () => {
        if (soundscapeEnabled) {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
            setSoundscapeEnabled(false);
        } else {
            setSoundscapeEnabled(true);
            playSound(currentSound);
        }
    };

    const playSound = (soundId: string) => {
        const sound = soundscapes.find(s => s.id === soundId);
        if (!sound || sound.id === 'none') {
            if (audioRef.current) {
                audioRef.current.pause();
            }
            return;
        }

        if (!audioRef.current) {
            audioRef.current = new Audio();
            audioRef.current.loop = true;
        }

        audioRef.current.src = sound.url;
        audioRef.current.volume = soundVolume;
        audioRef.current.play().catch(err => console.log('Audio play failed:', err));
    };

    const changeSound = (soundId: string) => {
        setCurrentSound(soundId);
        if (soundscapeEnabled) {
            playSound(soundId);
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newVolume = parseFloat(e.target.value);
        setSoundVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    // Cleanup audio on unmount
    useEffect(() => {
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    // Breathing cycle management
    useEffect(() => {
        if (!breathingGuideActive || !currentPreset) return;

        const pattern = currentPreset.breathingPattern;
        const phases: Array<{ name: 'inhale' | 'hold1' | 'exhale' | 'hold2', duration: number }> = [
            { name: 'inhale' as const, duration: pattern.inhale },
            { name: 'hold1' as const, duration: pattern.hold1 },
            { name: 'exhale' as const, duration: pattern.exhale },
            { name: 'hold2' as const, duration: pattern.hold2 }
        ].filter(p => p.duration > 0) as Array<{ name: 'inhale' | 'hold1' | 'exhale' | 'hold2', duration: number }>;

        let currentPhaseIndex = phases.findIndex(p => p.name === breathPhase);
        let progress = breathProgress;

        const interval = setInterval(() => {
            progress += 0.016; // ~60fps
            const currentPhaseDuration = phases[currentPhaseIndex].duration;

            if (progress >= currentPhaseDuration) {
                progress = 0;
                currentPhaseIndex = (currentPhaseIndex + 1) % phases.length;

                if (phases[currentPhaseIndex].name === 'inhale') {
                    setSessionStats(prev => ({
                        ...prev,
                        breathCycles: prev.breathCycles + 1,
                        duration: Math.floor((Date.now() - prev.startTime) / 1000)
                    }));
                }

                setBreathPhase(phases[currentPhaseIndex].name);
            }

            setBreathProgress(progress);

            if (materialRef.current) {
                const phaseProgress = progress / currentPhaseDuration;
                let targetScale = 1.0;

                if (breathPhase === 'inhale') {
                    targetScale = 1.0 + phaseProgress * 0.5;
                } else if (breathPhase === 'exhale') {
                    targetScale = 1.5 - phaseProgress * 0.5;
                } else {
                    targetScale = breathPhase === 'hold1' ? 1.5 : 1.0;
                }

                configRef.current.handDistance += (targetScale - configRef.current.handDistance) * 0.05;
            }
        }, 16);

        return () => clearInterval(interval);
    }, [breathingGuideActive, breathPhase, breathProgress, currentPreset]);

    // Session timer
    useEffect(() => {
        if (!sessionActive) return;

        const interval = setInterval(() => {
            setSessionStats(prev => {
                const newDuration = Math.floor((Date.now() - prev.startTime) / 1000);

                if (currentPreset && newDuration >= currentPreset.duration) {
                    stopMeditationSession();
                }

                return { ...prev, duration: newDuration };
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [sessionActive, currentPreset]);

    const takeScreenshot = () => {
        try {
            if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;
            rendererRef.current.render(sceneRef.current, cameraRef.current);
            const canvas = rendererRef.current.domElement;
            canvas.toBlob((blob: Blob | null) => {
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
                link.download = `aether-particle-${timestamp}.png`;
                link.href = url;
                link.click();
                setTimeout(() => URL.revokeObjectURL(url), 100);
                showNotification('Screenshot saved!', 'success');
            }, 'image/png');
        } catch (error) {
            console.error('Screenshot failed:', error);
            showNotification('Screenshot failed', 'error');
        }
    };

    const toggleRecording = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    const startRecording = () => {
        try {
            if (!rendererRef.current) return;
            const canvas = rendererRef.current.domElement;
            const stream = canvas.captureStream(60);

            recordedChunksRef.current = [];
            mediaRecorderRef.current = new MediaRecorder(stream, {
                mimeType: 'video/webm;codecs=vp9',
                videoBitsPerSecond: 8000000,
            });

            mediaRecorderRef.current.ondataavailable = (event: BlobEvent) => {
                if (event.data.size > 0) {
                    recordedChunksRef.current.push(event.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
                const url = URL.createObjectURL(blob);
                const link = document.createElement('a');
                const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
                link.download = `aether-recording-${timestamp}.webm`;
                link.href = url;
                link.click();

                setTimeout(() => URL.revokeObjectURL(url), 100);
                showNotification('Recording saved!', 'success');
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            showNotification('Recording started', 'info');
        } catch (error) {
            console.error('Recording failed:', error);
            showNotification('Recording failed. Try a different browser.', 'error');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            info: '#06b6d4',
        };

        const notification = document.createElement('div');
        notification.style.cssText = `
      position: fixed;
      top: 5rem;
      right: 2rem;
      background: ${colors[type]};
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      z-index: 50;
      font-size: 0.875rem;
      font-family: monospace;
      transition: all 0.3s;
      opacity: 0;
      transform: translateY(-10px);
    `;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);

        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-10px)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    };

    return (
        <div className={styles['particle-container']}>
            {/* Loading Screen */}
            {isLoading && (
                <div className={styles['loading-screen']}>
                    <div className={styles.loader}></div>
                    <h2 className={styles['loading-text']}>INITIALIZING VISION ENGINE</h2>
                </div>
            )}

            {/* Canvas */}
            <canvas ref={canvasRef} className={styles.canvas} />

            {/* UI Overlay */}
            <div className={styles['ui-overlay']}>
                {/* Header */}
                <div className={styles.header}>
                    <div>
                        <h1 className={styles['logo-title']}>AETHER FOCUS</h1>
                        <p className={styles['logo-subtitle']}>Meditation & Breathing Guide</p>
                    </div>

                    <div className={styles['header-right']}>
                        <div className={styles['button-group']}>
                            <Link
                                href="/how-to"
                                className={`${styles['glass-panel']} ${styles['export-btn']}`}
                                title="How To Guide"
                            >
                                <span className="material-icons">help_outline</span>
                                <span className={styles['btn-text']}>GUIDE</span>
                            </Link>
                            <button
                                onClick={takeScreenshot}
                                className={`${styles['glass-panel']} ${styles['export-btn']}`}
                                title="Take Screenshot"
                            >
                                <span className="material-icons">photo_camera</span>
                                <span className={styles['btn-text']}>SNAP</span>
                            </button>
                            <button
                                onClick={toggleRecording}
                                className={`${styles['glass-panel']} ${styles['export-btn']} ${isRecording ? styles['recording-border'] : ''}`}
                                title="Record Video"
                            >
                                <span className={`material-icons ${isRecording ? styles['recording-pulse'] : ''}`}>
                                    videocam
                                </span>
                                <span className={styles['btn-text']}>{isRecording ? 'STOP' : 'REC'}</span>
                            </button>
                        </div>

                        <div className={styles['status-indicator']}>
                            <div className={`${styles['status-dot']} ${isActive ? styles.active : styles.inactive}`}></div>
                            <span className={`${styles['status-text']} ${isActive ? styles.active : styles.inactive}`}>
                                {status}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Meditation Mode Toggle */}
                <div className={styles['meditation-toggle-container']}>
                    <button
                        onClick={() => {
                            setMeditationMode(!meditationMode);
                            setShowPresets(!showPresets);
                        }}
                        className={`${styles['glass-panel']} ${styles['meditation-toggle']} ${meditationMode ? styles['active'] : ''}`}
                        title="Toggle Meditation Mode"
                    >
                        <span className="material-icons">{meditationMode ? 'self_improvement' : 'spa'}</span>
                        <span className={styles['btn-text']}>{meditationMode ? 'MEDITATION ON' : 'MEDITATION MODE'}</span>
                    </button>
                </div>

                {/* Meditation Presets Panel */}
                {showPresets && (
                    <div className={`${styles['glass-panel']} ${styles['presets-panel']}`}>
                        <div className={styles['presets-header']}>
                            <h3 className={styles['presets-title']}>Choose Your Practice</h3>
                            <button onClick={() => setShowPresets(false)} className={styles['close-btn']}>
                                <span className="material-icons">close</span>
                            </button>
                        </div>
                        <div className={styles['presets-grid']}>
                            {meditationPresets.map((preset) => (
                                <button
                                    key={preset.name}
                                    onClick={() => {
                                        startMeditationPreset(preset);
                                        setShowPresets(false);
                                    }}
                                    className={styles['preset-card']}
                                >
                                    <span className="material-icons" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                                        {preset.icon}
                                    </span>
                                    <h4 className={styles['preset-name']}>{preset.name}</h4>
                                    <p className={styles['preset-desc']}>{preset.description}</p>
                                    <p className={styles['preset-duration']}>{Math.floor(preset.duration / 60)} minutes</p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Breathing Guide Overlay */}
                {breathingGuideActive && currentPreset && (
                    <div className={styles['breathing-guide']}>
                        <div className={styles['breathing-circle']} style={{
                            transform: breathPhase === 'inhale' ? 'scale(1.5)' : breathPhase === 'exhale' ? 'scale(0.8)' : 'scale(1.2)',
                            transition: `transform ${currentPreset.breathingPattern[breathPhase]}s ease-in-out`
                        }}>
                            <div className={styles['breathing-text']}>
                                {breathPhase === 'inhale' && '🌬️ Breathe In'}
                                {breathPhase === 'hold1' && '⏸️ Hold'}
                                {breathPhase === 'exhale' && '💨 Breathe Out'}
                                {breathPhase === 'hold2' && '⏸️ Hold'}
                            </div>
                            <div className={styles['breathing-countdown']}>
                                {Math.ceil(currentPreset.breathingPattern[breathPhase] - breathProgress)}s
                            </div>
                        </div>
                    </div>
                )}

                {/* Session Stats */}
                {sessionActive && (
                    <div className={`${styles['glass-panel']} ${styles['session-stats']}`}>
                        <div className={styles['stat-item']}>
                            <span className="material-icons">timer</span>
                            <span>{Math.floor(sessionStats.duration / 60)}:{(sessionStats.duration % 60).toString().padStart(2, '0')}</span>
                        </div>
                        <div className={styles['stat-item']}>
                            <span className="material-icons">air</span>
                            <span>{sessionStats.breathCycles} breaths</span>
                        </div>
                        <button
                            onClick={stopMeditationSession}
                            className={styles['stop-session-btn']}
                            title="Stop Session"
                        >
                            <span className="material-icons">stop_circle</span>
                        </button>
                    </div>
                )}

                {/* Configuration Panel */}
                <div className={`${styles['glass-panel']} ${styles['config-panel']}`}>
                    <h3 className={styles['config-title']}>Configuration</h3>

                    <div className={styles['config-section']}>
                        <label className={styles['config-label']}>Geometry</label>
                        <div className={styles['button-grid']}>
                            {(['heart', 'saturn', 'flower', 'buddha', 'fireworks', 'sphere', 'lotus', 'spiral', 'om'] as const).map((shape) => (
                                <button
                                    key={shape}
                                    onClick={() => handleSetShape(shape)}
                                    className={styles['shape-btn']}
                                >
                                    {shape === 'buddha' ? 'Meditate' :
                                        shape === 'fireworks' ? 'Burst' :
                                            shape === 'sphere' ? 'Orb' :
                                                shape === 'om' ? 'OM ॐ' :
                                                    shape}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles['config-section']}>
                        <label className={styles['config-label']}>Color Palette</label>
                        <div className={styles['color-buttons']}>
                            <button
                                onClick={() => handleSetColorMode('solid')}
                                className={`${styles['color-btn']} ${styles['color-btn-solid']}`}
                            >
                                Solid
                            </button>
                            <button
                                onClick={() => handleSetColorMode('rainbow')}
                                className={`${styles['color-btn']} ${styles['color-btn-rainbow']}`}
                            >
                                Rainbow
                            </button>
                        </div>
                        <div className={styles['color-buttons']}>
                            <button
                                onClick={() => handleSetColorMode('sunset')}
                                className={`${styles['color-btn']} ${styles['color-btn-sunset']}`}
                            >
                                Sunset
                            </button>
                            <button
                                onClick={() => handleSetColorMode('ocean')}
                                className={`${styles['color-btn']} ${styles['color-btn-ocean']}`}
                            >
                                Ocean
                            </button>
                        </div>
                    </div>
                    <div className={styles['config-section']}>
                        <hr className={styles['config-hr']} />

                        <label className={styles['config-text-center']}>Gestural Particle System</label>
                        <p className={styles['config-para']}>A Gestural Particle System is a particle-based animation engine where particles dynamically react to user gestures—like motion, touch, or cursor input—to create interactive visual effects.</p>
                        <a href="https://github.com/carthworks/aether-gestural-engine" target="_blank" rel="noopener noreferrer">
                            <span className={styles['config-link']}>github repo</span>
                        </a>
                        <span className={styles['config-author-name']}>by tkarthikeyan@gmail.com</span>
                    </div>
                    {solidColorVisible && (
                        <div className={styles['color-picker-container']}>
                            <input
                                type="color"
                                value={colorPickerValue}
                                onChange={handleColorPickerChange}
                                className={styles['color-picker']}
                            />
                            <span className={styles['color-picker-label']}>Manual Tint</span>
                        </div>
                    )}

                    {/* Ambient Soundscape Section */}
                    <div className={styles['config-section']}>
                        <label className={styles['config-label']}>
                            <span className="material-icons" style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>music_note</span>
                            Ambient Soundscape
                        </label>

                        <div style={{ marginBottom: '1rem' }}>
                            <button
                                onClick={toggleSoundscape}
                                className={`${styles['shape-btn']} ${soundscapeEnabled ? styles['active-sound'] : ''}`}
                                style={{
                                    width: '100%',
                                    background: soundscapeEnabled ? 'linear-gradient(135deg, #10b981, #06b6d4)' : '',
                                    color: soundscapeEnabled ? 'white' : ''
                                }}
                            >
                                <span className="material-icons" style={{ marginRight: '0.5rem' }}>
                                    {soundscapeEnabled ? 'volume_up' : 'volume_off'}
                                </span>
                                {soundscapeEnabled ? 'Sound ON' : 'Sound OFF'}
                            </button>
                        </div>

                        {soundscapeEnabled && (
                            <>
                                <div className={styles['button-grid']} style={{ marginBottom: '1rem' }}>
                                    {soundscapes.filter(s => s.id !== 'none').map((sound) => (
                                        <button
                                            key={sound.id}
                                            onClick={() => changeSound(sound.id)}
                                            className={`${styles['shape-btn']} ${currentSound === sound.id ? styles['active-sound'] : ''}`}
                                            title={sound.description}
                                            style={{
                                                background: currentSound === sound.id ? 'rgba(16, 185, 129, 0.3)' : '',
                                                border: currentSound === sound.id ? '2px solid #10b981' : ''
                                            }}
                                        >
                                            <span className="material-icons" style={{ fontSize: '1rem', display: 'block', marginBottom: '0.2rem' }}>
                                                {sound.icon}
                                            </span>
                                            <span style={{ fontSize: '0.7rem' }}>{sound.name}</span>
                                        </button>
                                    ))}
                                </div>

                                <div style={{ padding: '0.5rem 0' }}>
                                    <label className={styles['config-label']} style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                                        Volume: {Math.round(soundVolume * 100)}%
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.05"
                                        value={soundVolume}
                                        onChange={handleVolumeChange}
                                        className={styles['volume-slider']}
                                        style={{ width: '100%' }}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Help Panel */}
                <div className={styles['help-container']}>
                    <button
                        onClick={() => setHelpVisible(!helpVisible)}
                        className={`${styles['glass-panel']} ${styles['help-btn']}`}
                    >
                        <span className="material-icons">question_mark</span>
                    </button>

                    <div
                        className={`${styles['glass-panel']} ${styles['help-panel']}`}
                        style={{
                            visibility: helpVisible ? 'visible' : 'hidden',
                            opacity: helpVisible ? 1 : 0,
                            pointerEvents: helpVisible ? 'auto' : 'none',
                            transition: 'opacity 0.3s ease, visibility 0.3s ease',
                            position: helpVisible ? 'relative' : 'absolute',
                            zIndex: helpVisible ? 10 : -1,
                        }}
                    >
                        <div className={styles['help-header']}>
                            <span className={styles['help-title']}>CONTROLS</span>
                            <button onClick={() => setHelpVisible(false)} className={styles['close-btn']}>
                                <span className="material-icons">close</span>
                            </button>
                        </div>

                        <div className={styles['controls-list']}>
                            <div className={styles['control-item']}>
                                <span className={`material-icons ${styles['control-icon']} ${styles.emerald}`}>front_hand</span>
                                <div className={styles['control-info']}>
                                    <span className={styles['control-name']}>Open Hand</span>
                                    <span className={styles['control-desc']}>Particles relax & expand</span>
                                </div>
                            </div>
                            <div className={styles['control-item']}>
                                <span className={`material-icons ${styles['control-icon']} ${styles.emerald}`}>back_hand</span>
                                <div className={styles['control-info']}>
                                    <span className={styles['control-name']}>Fist Clench</span>
                                    <span className={styles['control-desc']}>Particles contract tightly</span>
                                </div>
                            </div>
                            <div className={styles['control-item']}>
                                <span className={`material-icons ${styles['control-icon']} ${styles.cyan}`}>compare_arrows</span>
                                <div className={styles['control-info']}>
                                    <span className={styles['control-name']}>Two Hands</span>
                                    <span className={styles['control-desc']}>Move apart to zoom in</span>
                                </div>
                            </div>
                            <div className={styles['control-item']}>
                                <span className={`material-icons ${styles['control-icon']} ${styles.purple}`}>pinch</span>
                                <div className={styles['control-info']}>
                                    <span className={styles['control-name']}>Pinch</span>
                                    <span className={styles['control-desc']}>Control particle size</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles['video-section']}>
                            <p className={styles['video-label']}>Sensor Feed</p>
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                className={styles['webcam-video']}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

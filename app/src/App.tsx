import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PaperTexture from './components/PaperTexture';
import Navigation from './components/Navigation';
import HeroSection from './sections/HeroSection';
import SceneSection from './sections/SceneSection';
import type { SceneConfig } from './sections/SceneSection';
import ReflectionSection from './sections/ReflectionSection';
import scene1School from './assets/scene1-school.jpg?inline';
import scene2Jobmarket from './assets/scene2-jobmarket.jpg?inline';
import scene3Construction from './assets/scene3-construction.jpg?inline';
import scene4Parenting from './assets/scene4-parenting.jpg?inline';
import scene5Hospital from './assets/scene5-hospital.jpg?inline';
import scene6Graveyard from './assets/scene6-graveyard.jpg?inline';

gsap.registerPlugin(ScrollTrigger);

const scenes: SceneConfig[] = [
  {
    id: 0,
    image: scene1School,
    quote: '等考上大学就轻松了',
    bgColor: '#FFF8E7',
    borderColor: '#8B7355',
    shadowColor: 'rgba(139,115,85,0.2)',
    layout: 'left-image',
    bubbleDirection: 'right',
    imageRotation: -2,
    particles: { count: 20, color: '#F5D76E' },
  },
  {
    id: 1,
    image: scene2Jobmarket,
    quote: '找到工作就轻松了',
    bgColor: '#F0F0F0',
    borderColor: '#A0A0A0',
    shadowColor: 'rgba(160,160,160,0.25)',
    layout: 'right-image',
    bubbleDirection: 'left',
    imageRotation: 1.5,
    scanLines: true,
  },
  {
    id: 2,
    image: scene3Construction,
    quote: '等退休了咱们就轻松了',
    bgColor: '#D4A574',
    borderColor: '#8B6914',
    shadowColor: 'rgba(139,105,20,0.25)',
    layout: 'centered',
    bubbleDirection: 'up',
    typewriterSpeed: 90,
    particles: { count: 25, color: '#E8845F' },
  },
  {
    id: 3,
    image: scene4Parenting,
    quote: '孩子长大了就轻松了',
    bgColor: '#2A2530',
    borderColor: '#D4A853',
    shadowColor: 'rgba(212,168,83,0.3)',
    layout: 'left-image',
    bubbleDirection: 'right',
    lampGlow: true,
  },
  {
    id: 4,
    image: scene5Hospital,
    quote: '等你病好了就轻松了',
    bgColor: '#E0ECEF',
    borderColor: '#7A8B8F',
    shadowColor: 'rgba(122,139,143,0.25)',
    layout: 'right-image',
    bubbleDirection: 'left',
    typewriterSpeed: 100,
    imageSaturate: 0.85,
    heartbeat: true,
  },
  {
    id: 5,
    image: scene6Graveyard,
    quote: '你这次终于轻松了',
    bgColor: '#8B9DAF',
    borderColor: '#6B7B8D',
    shadowColor: 'rgba(107,123,141,0.3)',
    layout: 'centered',
    bubbleDirection: 'up',
    typewriterSpeed: 120,
    imageSaturate: 0.7,
    imageBrightness: 0.95,
    smoke: true,
    sketchTransition: true,
  },
];

function App() {
  const [activeScene, setActiveScene] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
    });
    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as any);
    };
  }, []);

  // Refresh ScrollTrigger on load
  useEffect(() => {
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);
    // Also refresh after a short delay for images
    const timer = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(timer);
    };
  }, []);

  const handleSceneVisible = useCallback((id: number) => {
    setActiveScene(id);
  }, []);

  const handleSceneClick = useCallback((index: number) => {
    const sceneElement = sceneRefs.current[index];
    if (sceneElement && lenisRef.current) {
      lenisRef.current.scrollTo(sceneElement, { offset: 0 });
    }
  }, []);

  const handleScrollStart = useCallback(() => {
    const firstScene = sceneRefs.current[0];
    if (firstScene && lenisRef.current) {
      lenisRef.current.scrollTo(firstScene, { offset: 0 });
    }
  }, []);

  return (
    <div className="relative">
      {/* Paper texture overlay */}
      <PaperTexture />

      {/* Navigation */}
      <Navigation activeScene={activeScene} onSceneClick={handleSceneClick} />

      {/* Hero */}
      <HeroSection onScrollStart={handleScrollStart} />

      {/* Scenes */}
      {scenes.map((scene, index) => (
        <div
          key={scene.id}
          ref={(el) => {
            sceneRefs.current[index] = el;
          }}
        >
          <SceneSection config={scene} onVisible={handleSceneVisible} />
        </div>
      ))}

      {/* Reflection */}
      <ReflectionSection />
    </div>
  );
}

export default App;

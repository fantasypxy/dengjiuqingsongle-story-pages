import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTypewriter } from '../hooks/useTypewriter';
import Particles from '../components/Particles';

gsap.registerPlugin(ScrollTrigger);

export type SceneLayout = 'left-image' | 'right-image' | 'centered';

export interface SceneConfig {
  id: number;
  image: string;
  quote: string;
  bgColor: string;
  borderColor: string;
  shadowColor: string;
  layout: SceneLayout;
  bubbleDirection: 'left' | 'right' | 'up';
  typewriterSpeed?: number;
  imageRotation?: number;
  imageSaturate?: number;
  imageBrightness?: number;
  particles?: {
    count: number;
    color: string;
  };
  scanLines?: boolean;
  lampGlow?: boolean;
  heartbeat?: boolean;
  smoke?: boolean;
  sketchTransition?: boolean;
}

interface SceneSectionProps {
  config: SceneConfig;
  onVisible: (id: number) => void;
}

const SceneSection = ({ config, onVisible }: SceneSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [triggerTypewriter, setTriggerTypewriter] = useState(false);

  const { displayed, complete } = useTypewriter(
    config.quote,
    config.typewriterSpeed || 80,
    triggerTypewriter
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: 'top 80%',
      end: 'top 20%',
      onEnter: () => {
        onVisible(config.id);
        gsap.to('body', {
          backgroundColor: config.bgColor,
          duration: 0.6,
          overwrite: true,
        });
      },
      onEnterBack: () => {
        onVisible(config.id);
        gsap.to('body', {
          backgroundColor: config.bgColor,
          duration: 0.6,
          overwrite: true,
        });
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        end: 'top 30%',
        toggleActions: 'play none none reverse',
      },
    });

    const imageX =
      config.layout === 'left-image'
        ? -60
        : config.layout === 'right-image'
        ? 60
        : 0;
    const imageY = config.layout === 'centered' ? 40 : 0;

    tl.from(imageRef.current, {
      x: imageX,
      y: imageY,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    }).from(
      bubbleRef.current,
      {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(1.5)',
      },
      '-=0.4'
    );

    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      onEnter: () => setTriggerTypewriter(true),
      onEnterBack: () => setTriggerTypewriter(true),
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section) st.kill();
      });
    };
  }, [config.id, config.bgColor, config.layout, onVisible]);

  useEffect(() => {
    if (!config.sketchTransition || !imageRef.current) return;

    const img = imageRef.current.querySelector('img');
    if (!img) return;

    gsap.to(img, {
      filter: 'saturate(0) blur(0.5px)',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'bottom 80%',
        end: 'bottom 20%',
        scrub: true,
      },
    });
  }, [config.sketchTransition]);

  const bubbleClass =
    config.bubbleDirection === 'left'
      ? 'bubble-left'
      : config.bubbleDirection === 'right'
      ? 'bubble-right'
      : 'bubble-up';

  const isLightBg = (color: string): boolean => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.4;
  };

  const lightBackground = isLightBg(config.bgColor);

  // Bubble: always white bg with black text for maximum contrast
  // Use thick black border + drop shadow to make it visible on ALL backgrounds
  const bubbleBg = '#FFFFFF';
  const bubbleBorder = '#2C2C2C';
  const textColor = '#2C2C2C';

  // On light backgrounds, add extra shadow to separate bubble from bg
  const bubbleShadow = lightBackground
    ? '0 4px 20px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.08)'
    : '0 4px 20px rgba(0,0,0,0.3)';

  return (
    <section
      ref={sectionRef}
      className="scene-section relative"
      style={{ backgroundColor: config.bgColor }}
    >
      {config.scanLines && (
        <div className="absolute inset-0 scan-lines pointer-events-none" />
      )}

      {config.lampGlow && (
        <div
          className="absolute inset-0 lamp-glow pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 30% 50%, rgba(212,168,83,0.3) 0%, transparent 60%)',
          }}
        />
      )}

      {config.sketchTransition && (
        <div className="absolute inset-0 vignette pointer-events-none" />
      )}

      {config.particles && (
        <Particles
          count={config.particles.count}
          color={config.particles.color}
          className="z-10"
        />
      )}

      {config.smoke && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="smoke-wisp absolute"
              style={{
                bottom: '30%',
                left: `${45 + i * 5}%`,
                width: '20px',
                height: '60px',
                background:
                  'linear-gradient(to top, rgba(200,200,200,0.2), transparent)',
                borderRadius: '50%',
                filter: 'blur(4px)',
                animationDelay: `${i * 2}s`,
                animationDuration: `${6 + i * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {config.heartbeat && (
        <div className="absolute bottom-8 left-0 right-0 pointer-events-none z-10">
          <svg
            className="heartbeat-line w-full h-8"
            viewBox="0 0 1200 40"
            preserveAspectRatio="none"
          >
            <path
              d="M0,20 L400,20 L420,20 L440,5 L460,35 L480,20 L500,20 L800,20 L820,20 L840,5 L860,35 L880,20 L1200,20"
              fill="none"
              stroke={config.borderColor}
              strokeWidth="1"
              opacity="0.3"
            />
          </svg>
        </div>
      )}

      <div
        className={`relative z-20 w-full max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-0 ${
          config.layout === 'centered'
            ? 'flex flex-col items-center text-center'
            : 'flex flex-col md:flex-row items-center gap-8 md:gap-12'
        } ${
          config.layout === 'right-image' ? 'md:flex-row-reverse' : ''
        }`}
      >
        <div
          ref={imageRef}
          className={`${
            config.layout === 'centered'
              ? 'w-full max-w-lg mb-8'
              : 'w-full md:w-1/2 max-w-lg'
          }`}
          style={{
            transform: `rotate(${config.imageRotation || 0}deg)`,
          }}
        >
          <div
            className="comic-panel overflow-hidden"
            style={{
              borderColor: config.borderColor,
              '--shadow-color': config.shadowColor,
            } as React.CSSProperties}
          >
            <img
              src={config.image}
              alt={`Scene ${config.id}`}
              className="w-full h-auto"
              style={{
                filter: `saturate(${config.imageSaturate || 1}) brightness(${
                  config.imageBrightness || 1
                })`,
              }}
              loading="lazy"
            />
          </div>
        </div>

        <div
          ref={bubbleRef}
          className={`${
            config.layout === 'centered'
              ? 'w-full max-w-md'
              : 'w-full md:w-1/2 max-w-md'
          }`}
        >
          <div
            className={`speech-bubble relative inline-block ${bubbleClass} ${
              complete ? 'typing-complete' : ''
            }`}
            style={{
              backgroundColor: bubbleBg,
              border: `3px solid ${bubbleBorder}`,
              borderRadius: '24px',
              padding: '20px 28px',
              maxWidth: '100%',
              boxShadow: bubbleShadow,
            }}
          >
            <p
              className="font-bubble text-2xl md:text-3xl leading-relaxed"
              style={{
                color: textColor,
                minHeight: '3rem',
                fontWeight: 700,
              }}
              aria-live="polite"
            >
              {displayed}
              {!complete && triggerTypewriter && (
                <span
                  className="cursor-blink inline-block ml-1 align-middle"
                  style={{
                    width: '2px',
                    height: '1.2em',
                    backgroundColor: textColor,
                  }}
                />
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SceneSection;

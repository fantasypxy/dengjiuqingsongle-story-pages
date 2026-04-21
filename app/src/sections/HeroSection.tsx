import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import heroRabbit from '../assets/hero-rabbit.png?inline';

interface HeroSectionProps {
  onScrollStart: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onScrollStart }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const rabbitRef = useRef<HTMLImageElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const chevronRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.from(titleRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    })
      .from(
        subtitleRef.current,
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
        },
        '-=0.4'
      )
      .from(
        rabbitRef.current,
        {
          scale: 0.9,
          opacity: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
        },
        '-=0.3'
      )
      .from(
        taglineRef.current,
        {
          y: 15,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
        },
        '-=0.5'
      )
      .from(
        chevronRef.current,
        {
          opacity: 0,
          duration: 0.5,
        },
        '-=0.2'
      );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (chevronRef.current) {
        const scrollY = window.scrollY;
        chevronRef.current.style.opacity = scrollY > 50 ? '0' : '1';
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6"
      style={{ backgroundColor: '#FFF8E7' }}
    >
      <div className="text-center max-w-2xl mx-auto">
        {/* Main title */}
        <h1
          ref={titleRef}
          className="font-display text-5xl md:text-7xl text-ink mb-4"
          style={{ lineHeight: 1.2 }}
        >
          等...就轻松了
        </h1>

        {/* English subtitle */}
        <p
          ref={subtitleRef}
          className="font-heading text-xl md:text-2xl text-gray-500 font-normal mb-8"
        >
          The Illusion of Later
        </p>

        {/* Hero rabbit */}
        <div className="flex justify-center mb-8">
          <img
            ref={rabbitRef}
            src={heroRabbit}
            alt="Cute rabbit character"
            className="w-40 h-40 md:w-52 md:h-52 object-contain"
            loading="eager"
          />
        </div>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="font-body text-base text-gray-500 font-light"
        >
          A story about the happiness we keep postponing
        </p>
      </div>

      {/* Scroll chevron */}
      <div
        ref={chevronRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-chevron cursor-pointer"
        onClick={onScrollStart}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8B7355"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;

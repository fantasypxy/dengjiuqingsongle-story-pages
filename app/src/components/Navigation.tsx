import React, { useState, useEffect } from 'react';

interface NavigationProps {
  activeScene: number;
  onSceneClick: (index: number) => void;
}

const sceneNames = [
  'Student Days',
  'Job Hunt',
  'Construction',
  'Parenting',
  'Hospital',
  'Graveyard',
];

const sceneColors = [
  '#F5D76E',
  '#A0A0A0',
  '#D4A574',
  '#D4A853',
  '#7A8B8F',
  '#6B7B8D',
];

const Navigation: React.FC<NavigationProps> = ({ activeScene, onSceneClick }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      style={{
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        backgroundColor: 'rgba(255,255,255,0.1)',
      }}
    >
      <div className="flex items-center justify-between px-6 md:px-10 py-4">
        {/* Left: Site title */}
        <div
          className="font-heading text-white text-lg md:text-xl font-semibold tracking-[0.15em]"
          style={{ textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}
        >
          LATER
        </div>

        {/* Right: Scene dots */}
        <div className="hidden md:flex items-center gap-3">
          <span
            className="font-heading text-sm font-medium mr-2"
            style={{
              color: sceneColors[activeScene] || '#fff',
              textShadow: '0 1px 3px rgba(0,0,0,0.3)',
              transition: 'color 0.5s ease',
            }}
          >
            {sceneNames[activeScene] || ''}
          </span>
          {sceneNames.map((_, index) => (
            <button
              key={index}
              onClick={() => onSceneClick(index)}
              className={`rounded-full transition-all duration-300 ${
                activeScene === index ? 'nav-dot-active' : ''
              }`}
              style={{
                width: activeScene === index ? '14px' : '10px',
                height: activeScene === index ? '14px' : '10px',
                backgroundColor:
                  activeScene === index
                    ? sceneColors[index]
                    : 'rgba(255,255,255,0.4)',
                border: `2px solid ${
                  activeScene === index
                    ? sceneColors[index]
                    : 'rgba(255,255,255,0.3)'
                }`,
                cursor: 'pointer',
              }}
              aria-label={`Go to scene ${index + 1}: ${sceneNames[index]}`}
            />
          ))}
        </div>

        {/* Mobile: just scene name */}
        <div className="md:hidden">
          <span
            className="font-heading text-sm font-medium"
            style={{
              color: sceneColors[activeScene] || '#fff',
              textShadow: '0 1px 3px rgba(0,0,0,0.3)',
              transition: 'color 0.5s ease',
            }}
          >
            {sceneNames[activeScene] || ''}
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

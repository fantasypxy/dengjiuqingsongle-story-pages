import React from 'react';

interface ParticleProps {
  count?: number;
  color?: string;
  minSize?: number;
  maxSize?: number;
  minDuration?: number;
  maxDuration?: number;
  className?: string;
}

const Particles: React.FC<ParticleProps> = ({
  count = 20,
  color = '#F5D76E',
  minSize = 3,
  maxSize = 7,
  minDuration = 10,
  maxDuration = 20,
  className = '',
}) => {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * (maxSize - minSize) + minSize,
    left: Math.random() * 100,
    delay: -(Math.random() * 15),
    duration: Math.random() * (maxDuration - minDuration) + minDuration,
    drift: (Math.random() - 0.5) * 100,
    opacity: Math.random() * 0.2 + 0.1,
  }));

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            backgroundColor: color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
            '--particle-opacity': p.opacity,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
};

export default Particles;

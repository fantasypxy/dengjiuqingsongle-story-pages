import React from 'react';
import paperTexture from '../assets/paper-texture.jpg?inline';

const PaperTexture: React.FC = () => {
  return (
    <div
      className="paper-overlay"
      aria-hidden="true"
      style={{ backgroundImage: `url(${paperTexture})` }}
    />
  );
};

export default PaperTexture;

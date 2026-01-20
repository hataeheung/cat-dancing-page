import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import './DancingCat.css';

const ANIMATION_TYPES = [
  { id: 'dance', label: 'Dance', icon: '💃' },
  { id: 'bounce', label: 'Bounce', icon: '⬆️' },
  { id: 'spin', label: 'Spin', icon: '🔄' },
  { id: 'sway', label: 'Sway', icon: '↔️' },
];

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [animationType, setAnimationType] = useState('dance');

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  const changeAnimation = (type) => {
    setAnimationType(type);
    setIsPlaying(true);
  };

  const getAnimationClass = () => {
    const baseClass = animationType === 'dance' ? 'dancing' :
                      animationType === 'bounce' ? 'bouncing' :
                      animationType === 'spin' ? 'spinning' :
                      animationType === 'sway' ? 'swaying' : 'dancing';
    return `${baseClass} ${!isPlaying ? 'paused' : ''}`;
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat</h1>

      <div className="cat-stage">
        <div className="disco-lights">
          <div className="light light-1"></div>
          <div className="light light-2"></div>
          <div className="light light-3"></div>
        </div>

        <img
          src={catImage}
          alt="Dancing Cat"
          className={`cat-image ${getAnimationClass()}`}
          onClick={toggleAnimation}
        />

        <div className="floor-reflection"></div>
      </div>

      <div className="controls">
        <button
          className={`play-button ${isPlaying ? 'playing' : ''}`}
          onClick={toggleAnimation}
          aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
        >
          {isPlaying ? '⏸️ Pause' : '▶️ Play'}
        </button>

        <div className="animation-selector">
          {ANIMATION_TYPES.map((anim) => (
            <button
              key={anim.id}
              className={`anim-button ${animationType === anim.id ? 'active' : ''}`}
              onClick={() => changeAnimation(anim.id)}
              aria-label={`Select ${anim.label} animation`}
            >
              <span className="anim-icon">{anim.icon}</span>
              <span className="anim-label">{anim.label}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="hint">Click on the cat to toggle animation!</p>
    </div>
  );
}

export default DancingCat;

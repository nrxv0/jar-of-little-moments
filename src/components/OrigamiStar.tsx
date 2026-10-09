import React from 'react';
import { STAR_COLORS } from '../data/constants';
import { StarColorId } from '../types';

interface OrigamiStarProps {
  colorId?: StarColorId;
  size?: number; // pixel width/height
  rotation?: number; // degrees
  className?: string;
  onClick?: () => void;
  title?: string;
  glow?: boolean;
}

export const OrigamiStar: React.FC<OrigamiStarProps> = ({
  colorId = 'butter',
  size = 48,
  rotation = 0,
  className = '',
  onClick,
  title,
  glow = false,
}) => {
  const color = STAR_COLORS[colorId] || STAR_COLORS.butter;

  return (
    <div
      onClick={onClick}
      title={title}
      className={`relative inline-flex items-center justify-center transition-transform ${
        onClick ? 'cursor-pointer hover:scale-125' : ''
      } ${className}`}
      style={{
        transform: `rotate(${rotation}deg)`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={`filter ${
          glow ? 'drop-shadow-[0_0_12px_rgba(253,224,146,0.8)]' : 'drop-shadow-[0_4px_6px_rgba(81,67,56,0.22)]'
        }`}
      >
        {/* Base Star */}
        <polygon
          fill={color.fill}
          points="50,5 64,36 98,38 72,61 80,95 50,75 20,95 28,61 2,38 36,36"
        />
        {/* Shaded Fold Hemisphere (depth & dimension) */}
        <polygon
          fill={color.darkFill}
          opacity="0.6"
          points="50,5 50,75 20,95 28,61 2,38 36,36"
        />
        {/* Highlighted Facet (origami puffy pillow light crease) */}
        <polygon
          fill={color.lightFill}
          opacity="0.8"
          points="50,5 64,36 50,75"
        />
        {/* Soft center crease line */}
        <line
          x1="50"
          y1="5"
          x2="50"
          y2="75"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

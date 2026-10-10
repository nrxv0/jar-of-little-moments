import React, { useState } from 'react';
import { Memory, JarPersonalization } from '../types';
import { STAR_COLORS } from '../data/constants';
import { ACCENT_PALETTES, ATMOSPHERE_CONFIGS } from '../data/personalization';
import { OrigamiStar } from './OrigamiStar';
import { playJarTap, playChime } from '../utils/audio';
import { Heart, Flower2, Sparkles } from 'lucide-react';

interface MemoryJarProps {
  memories: Memory[];
  personalization: JarPersonalization;
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: () => void;
  onOpenSettings?: () => void;
  onEmptyJar?: () => void;
}

export const MemoryJar: React.FC<MemoryJarProps> = ({
  memories,
  personalization,
  onSelectMemory,
  onOpenAddModal,
  onOpenSettings,
  onEmptyJar,
}) => {
  const [isJiggling, setIsJiggling] = useState(false);
  const [hoveredStarId, setHoveredStarId] = useState<string | null>(null);

  const atmosphereConfig =
    ATMOSPHERE_CONFIGS[personalization.atmosphere] || ATMOSPHERE_CONFIGS.daylight;
  const paletteConfig =
    ACCENT_PALETTES[personalization.palette] || ACCENT_PALETTES['warm-cream'];

  const displayName = personalization.jarName?.trim() || 'My Little Moments';

  // Trigger playful jar shake
  const handleJarShake = () => {
    setIsJiggling(true);
    playJarTap();
    playChime(1.1);
    setTimeout(() => {
      setIsJiggling(false);
    }, 700);
  };

  const handleEmptyJarClick = () => {
    if (
      window.confirm(
        `Are you sure you want to empty your jar?\n\nThis will remove all ${memories.length} folded star${
          memories.length === 1 ? '' : 's'
        } from "${displayName}". Your scrapbook collections will remain safe.`
      )
    ) {
      onEmptyJar?.();
    }
  };

  // Up to 14 most recent / prominent stars placed beautifully inside the jar volume
  const jarStars = memories.slice(0, 14);

  return (
    <section
      className={`relative w-full rounded-3xl p-6 md:p-10 flex flex-col items-center justify-center shadow-inner overflow-hidden border transition-all duration-500 ${atmosphereConfig.containerBg} ${atmosphereConfig.containerBorder}`}
    >
      {/* Ambient light bloom backdrops - dynamic based on chosen jar atmosphere */}
      <div
        className={`absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full pointer-events-none transition-all duration-500 ${atmosphereConfig.topGlow}`}
      />
      <div
        className={`absolute top-1/2 left-6 w-36 h-36 rounded-full pointer-events-none transition-all duration-500 ${atmosphereConfig.leftGlow}`}
      />
      <div
        className={`absolute bottom-6 right-6 w-40 h-40 rounded-full pointer-events-none transition-all duration-500 ${atmosphereConfig.rightGlow}`}
      />

      {/* Little top label strip */}
      <div
        className={`relative z-10 mb-6 flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full shadow-xs border transition-all duration-300 ${atmosphereConfig.topStripBg} ${atmosphereConfig.topStripBorder} ${atmosphereConfig.topStripText}`}
      >
        <span
          className="w-2 h-2 rounded-full transition-colors shrink-0"
          style={{ backgroundColor: paletteConfig.accentDot }}
        />
        <span className="text-[12px] font-semibold tracking-wide">
          {displayName}
        </span>
        <span className="text-[12px] opacity-75">
          • {memories.length === 0 ? 'Empty & waiting' : 'Tap any star to read'}
        </span>
        <button
          onClick={handleJarShake}
          className="ml-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all transform hover:scale-105 active:scale-95 shadow-xs"
          style={{
            backgroundColor: paletteConfig.pillBg,
            borderColor: paletteConfig.pillBorder,
            color: paletteConfig.pillText,
            borderWidth: '1px',
          }}
          title="Give the jar a gentle nudge"
        >
          Gently Tap Jar ✧
        </button>

        {memories.length > 0 && onEmptyJar && (
          <button
            onClick={handleEmptyJarClick}
            className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all hover:bg-[#fdc7c9]/60 text-[#795153] border border-[#ebd6c7]/80 shadow-xs hover:scale-105 active:scale-95"
            title="Empty all stars from this jar"
          >
            Empty Jar
          </button>
        )}
      </div>

      {/* The Mason Jar Vessel Container */}
      <div
        className={`relative w-full max-w-md h-[460px] flex flex-col items-center justify-end pb-8 transition-transform duration-300 ${
          isJiggling ? 'animate-bounce scale-[1.02]' : ''
        }`}
      >
        {/* Jar Lid (Vintage Cork & Brass Wire Wireframe) */}
        <div
          onClick={handleJarShake}
          className="relative z-20 flex flex-col items-center cursor-pointer group"
          title="Click to tap lid"
        >
          {/* Glass Lid Rim Knob */}
          <div
            className={`w-16 h-4 rounded-t-lg shadow-xs transition-colors duration-300 ${atmosphereConfig.lidRim}`}
          />

          {/* Cork Top */}
          <div
            className={`w-44 h-8 rounded-t-md shadow-md flex items-center justify-center border-t transition-colors duration-300 ${atmosphereConfig.lidCork}`}
          >
            <div className="w-36 h-1 bg-[#241910]/10 rounded-full" />
          </div>

          {/* Brass Neck Band & Wire Clasp */}
          <div
            className={`w-48 h-3.5 rounded-xs shadow-xs flex items-center justify-between px-2.5 border-t border-b transition-colors duration-300 ${atmosphereConfig.brassNeck}`}
          >
            <span className="w-2 h-2 rounded-full bg-[#715c1c] shadow-xs" />
            <span className="h-0.5 w-32 bg-[#dfc479]/60" />
            <span className="w-2 h-2 rounded-full bg-[#715c1c] shadow-xs" />
          </div>
        </div>

        {/* Glass Jar Body */}
        <div
          className={`relative z-10 w-80 sm:w-96 h-[380px] -mt-1 rounded-[56px] rounded-t-[32px] flex flex-col justify-end p-6 overflow-hidden border transition-all duration-500 ${atmosphereConfig.jarGlassBg} ${atmosphereConfig.jarGlassBorder} ${atmosphereConfig.jarShadow}`}
        >
          {/* Glass Specular Highlight Sheen (Left Curve) */}
          <div className="absolute top-6 left-5 w-4 h-64 bg-gradient-to-b from-white/70 via-white/20 to-transparent rounded-full pointer-events-none" />

          {/* Glass Specular Highlight Sheen (Right Soft Glow) */}
          <div className="absolute top-10 right-6 w-2 h-44 bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none" />

          {/* Graduated Jar Volume Measurement Marks (Engraved effect) */}
          <div className="absolute left-7 bottom-24 flex flex-col gap-8 opacity-40 pointer-events-none select-none transition-colors">
            <div className="flex items-center gap-1.5">
              <span className={`w-3 h-0.5 ${atmosphereConfig.marksLine}`} />
              <span className={`text-[9px] font-semibold tracking-wider ${atmosphereConfig.marksColor}`}>
                FULL OF JOY
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-0.5 ${atmosphereConfig.marksLine}`} />
              <span className={`text-[9px] font-semibold tracking-wider ${atmosphereConfig.marksColor}`}>
                HEALING
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`w-3 h-0.5 ${atmosphereConfig.marksLine}`} />
              <span className={`text-[9px] font-semibold tracking-wider ${atmosphereConfig.marksColor}`}>
                SPARKLES
              </span>
            </div>
          </div>

          {/* Handwritten Washi Label on Glass - personalized with jar name & accent palette */}
          <div
            className="absolute top-12 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-sm shadow-xs rotate-[-2deg] flex items-center gap-2 border washi-tape pointer-events-none transition-all duration-300 max-w-[280px]"
            style={{
              backgroundColor: paletteConfig.washiBg,
              borderColor: paletteConfig.washiBorder,
              color: paletteConfig.washiText,
            }}
          >
            <Heart
              className="w-3.5 h-3.5 shrink-0 transition-colors"
              style={{
                color: paletteConfig.washiHeart,
                fill: paletteConfig.washiHeart,
              }}
            />
            <span className="text-[12px] font-semibold tracking-wide truncate">
              {displayName}
            </span>
            <span className="text-[11px] opacity-75 font-medium shrink-0">
              • {memories.length === 0 ? 'Ready' : `${memories.length}`}
            </span>
          </div>

          {/* INSIDE THE JAR: Layered Origami Lucky Stars */}
          <div className="relative w-full h-[270px] flex items-end justify-center">
            {memories.length === 0 ? (
              <div className="z-30 mb-8 flex flex-col items-center text-center px-4 animate-in fade-in">
                <button
                  type="button"
                  onClick={onOpenAddModal}
                  className="cursor-pointer transform hover:scale-115 transition-transform mb-2 focus:outline-none"
                  title="Fold your first star"
                >
                  <OrigamiStar size={48} colorId="butter" glow={true} rotation={12} />
                </button>
                <p
                  className={`font-serif text-[15px] font-semibold max-w-[220px] leading-snug transition-colors ${
                    personalization.atmosphere === 'midnight'
                      ? 'text-[#f1ebfa]'
                      : 'text-[#241910]'
                  }`}
                >
                  {displayName} is waiting for its first memory
                </p>
                <button
                  type="button"
                  onClick={onOpenAddModal}
                  className="mt-3 px-4 py-1.5 rounded-full text-[12px] font-semibold shadow-xs transition-all"
                  style={{
                    backgroundColor: 'var(--theme-primary-bg)',
                    color: 'var(--theme-primary-text)',
                  }}
                >
                  Fold Your First Star
                </button>
              </div>
            ) : (
              jarStars.map((memory, index) => {
                const color = STAR_COLORS[memory.starColor] || STAR_COLORS.butter;
                const xPos = memory.xOffset ?? 20 + ((index * 23) % 65);
                const yPos = memory.yOffset ?? 25 + ((index * 19) % 65);
                const rotation = memory.rotation ?? (index * 27 - 40);
                const scale = memory.scale ?? (index % 3 === 0 ? 1.15 : 1.0);
                const isHovered = hoveredStarId === memory.id;

                return (
                  <button
                    key={memory.id}
                    onClick={() => {
                      playChime();
                      onSelectMemory(memory);
                    }}
                    onMouseEnter={() => setHoveredStarId(memory.id)}
                    onMouseLeave={() => setHoveredStarId(null)}
                    className={`group absolute transform transition-all duration-300 focus:outline-none ${
                      isHovered
                        ? 'scale-125 -translate-y-2 z-40'
                        : 'hover:scale-125 hover:-translate-y-2 z-20'
                    }`}
                    style={{
                      left: `${xPos}%`,
                      top: `${yPos}%`,
                      transform: `rotate(${rotation}deg) scale(${scale})`,
                    }}
                    title={memory.title}
                  >
                    <svg
                      className={`w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_4px_6px_rgba(81,67,56,0.25)] transition-transform duration-300 ${
                        isJiggling ? 'animate-spin' : ''
                      }`}
                      viewBox="0 0 100 100"
                    >
                      <polygon
                        fill={color.fill}
                        points="50,5 64,36 98,38 72,61 80,95 50,75 20,95 28,61 2,38 36,36"
                      />
                      <polygon
                        fill={color.darkFill}
                        opacity="0.6"
                        points="50,5 50,75 20,95 28,61 2,38 36,36"
                      />
                      <polygon
                        fill={color.lightFill}
                        points="50,5 64,36 50,75"
                      />
                      <line
                        x1="50"
                        y1="5"
                        x2="50"
                        y2="75"
                        stroke="rgba(255,255,255,0.4)"
                        strokeWidth="1.5"
                      />
                    </svg>

                    {/* Star Tooltip Pill */}
                    <span
                      className={`absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 text-[11px] font-semibold rounded-full whitespace-nowrap shadow-sm border pointer-events-none transition-opacity duration-200 ${
                        isHovered ? 'opacity-100 z-50' : 'opacity-0'
                      }`}
                      style={{
                        backgroundColor: 'var(--theme-bg-card)',
                        color: 'var(--theme-text-primary)',
                        borderColor: 'var(--theme-border-subtle)',
                      }}
                    >
                      {memory.title}
                    </span>
                  </button>
                );
              })
            )}

            {/* Clustered decorative base stars (filling bottom jar volume) */}
            {memories.length > 0 && (
              <>
                <div className="absolute bottom-1 right-24 opacity-60 pointer-events-none">
                  <svg className="w-8 h-8 rotate-[55deg]" viewBox="0 0 100 100">
                    <polygon
                      fill="#BDCBB3"
                      points="50,5 64,36 98,38 72,61 80,95 50,75 20,95 28,61 2,38 36,36"
                    />
                  </svg>
                </div>
                <div className="absolute bottom-2 left-16 opacity-60 pointer-events-none">
                  <svg className="w-9 h-9 rotate-[-45deg]" viewBox="0 0 100 100">
                    <polygon
                      fill="#E8D5F2"
                      points="50,5 64,36 98,38 72,61 80,95 50,75 20,95 28,61 2,38 36,36"
                    />
                  </svg>
                </div>
                <div className="absolute bottom-3 left-40 opacity-50 pointer-events-none">
                  <svg className="w-7 h-7 rotate-[18deg]" viewBox="0 0 100 100">
                    <polygon
                      fill="#FDE092"
                      points="50,5 64,36 98,38 72,61 80,95 50,75 20,95 28,61 2,38 36,36"
                    />
                  </svg>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Heavy Wooden Shelf Surface & Soft Ambient Drop Shadow */}
        <div
          className={`w-full max-w-lg h-5 rounded-full shadow-lg -mt-3 relative z-0 flex items-center justify-center border-t transition-colors duration-300 ${atmosphereConfig.woodShelfBg} ${atmosphereConfig.woodShelfBorder}`}
        >
          <div className="w-11/12 h-1 bg-[#241910]/10 rounded-full" />
        </div>
      </div>

      {/* Surrounding Whimsical Scenery: Pressed Wildflowers & Warm Intention */}
      <div
        className={`absolute bottom-5 left-8 hidden lg:flex items-center gap-1.5 text-[12px] font-medium opacity-80 transition-colors duration-300 ${atmosphereConfig.sceneryText}`}
      >
        <Flower2 className="w-4 h-4 text-[#7d5356]" />
        <span>Pressed chamomile & autumn cedar</span>
      </div>
      <div
        className={`absolute bottom-5 right-8 hidden lg:flex items-center gap-1.5 text-[12px] font-medium opacity-80 transition-colors duration-300 ${atmosphereConfig.sceneryText}`}
      >
        <Sparkles className="w-4 h-4 text-[#715c1c]" />
        <span>Every star folded with warm intention</span>
      </div>
    </section>
  );
};

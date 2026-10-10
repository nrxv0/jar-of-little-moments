import React, { useState } from 'react';
import { Memory } from '../types';
import { STAR_COLORS } from '../data/constants';
import { OrigamiStar } from './OrigamiStar';
import { playJarTap, playChime } from '../utils/audio';
import { Heart, Flower2, Sparkles } from 'lucide-react';

interface MemoryJarProps {
  memories: Memory[];
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: () => void;
}

export const MemoryJar: React.FC<MemoryJarProps> = ({
  memories,
  onSelectMemory,
  onOpenAddModal,
}) => {
  const [isJiggling, setIsJiggling] = useState(false);
  const [hoveredStarId, setHoveredStarId] = useState<string | null>(null);

  // Trigger playful jar shake
  const handleJarShake = () => {
    setIsJiggling(true);
    playJarTap();
    playChime(1.1);
    setTimeout(() => {
      setIsJiggling(false);
    }, 700);
  };

  // Up to 14 most recent / prominent stars placed beautifully inside the jar volume
  const jarStars = memories.slice(0, 14);

  return (
    <section className="relative w-full rounded-3xl bg-gradient-to-b from-[#fff1e8]/70 via-[#ffeadb]/50 to-[#fae4d5]/60 p-6 md:p-10 flex flex-col items-center justify-center shadow-inner overflow-hidden border border-[#ebd6c7]/50">
      {/* Ambient light bloom backdrops - soft and lightweight */}
      <div
        className="absolute -top-16 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full pointer-events-none opacity-40 blur-2xl bg-[#fde092]"
      ></div>
      <div
        className="absolute top-1/2 left-6 w-36 h-36 rounded-full pointer-events-none opacity-30 blur-xl bg-[#ffdada]"
      ></div>
      <div
        className="absolute bottom-6 right-6 w-40 h-40 rounded-full pointer-events-none opacity-30 blur-xl bg-[#d9e7ce]"
      ></div>

      {/* Little top label strip */}
      <div className="relative z-10 mb-6 flex items-center gap-2 bg-[#ffffff]/95 px-4 py-1.5 rounded-full shadow-xs border border-[#ebd6c7]/60">
        <span className="w-2 h-2 rounded-full bg-[#55624f]"></span>
        <span className="text-[12px] text-[#444841] font-medium">
          Gentle Jar Physics • Tap any folded star to read
        </span>
        <button
          onClick={handleJarShake}
          className="ml-2 px-2 py-0.5 rounded-full bg-[#ffeadb] hover:bg-[#fae4d5] text-[11px] font-semibold text-[#715c1c] transition-colors"
          title="Give the jar a gentle nudge"
        >
          Gently Tap Jar ✧
        </button>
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
          <div className="w-16 h-4 bg-[#f4dfcf]/90 rounded-t-lg shadow-xs group-hover:bg-[#ebd6c7] transition-colors"></div>

          {/* Cork Top */}
          <div className="w-44 h-8 bg-[#ebd6c7] rounded-t-md shadow-md flex items-center justify-center border-t border-[#d9ccba]">
            <div className="w-36 h-1 bg-[#241910]/10 rounded-full"></div>
          </div>

          {/* Brass Neck Band & Wire Clasp */}
          <div className="w-48 h-3.5 bg-[#cab067]/75 rounded-xs shadow-xs flex items-center justify-between px-2.5 border-t border-b border-[#715c1c]/20">
            <span className="w-2 h-2 rounded-full bg-[#715c1c] shadow-xs"></span>
            <span className="h-0.5 w-32 bg-[#dfc479]/60"></span>
            <span className="w-2 h-2 rounded-full bg-[#715c1c] shadow-xs"></span>
          </div>
        </div>

        {/* Glass Jar Body */}
        <div className="relative z-10 w-80 sm:w-96 h-[380px] -mt-1 rounded-[56px] rounded-t-[32px] bg-[#ffffff]/75 shadow-[0_20px_45px_rgba(81,67,56,0.12),inset_0_1px_6px_rgba(255,255,255,0.95)] flex flex-col justify-end p-6 overflow-hidden border border-white/80">
          {/* Glass Specular Highlight Sheen (Left Curve) */}
          <div className="absolute top-6 left-5 w-4 h-64 bg-gradient-to-b from-white/70 via-white/20 to-transparent rounded-full pointer-events-none"></div>

          {/* Glass Specular Highlight Sheen (Right Soft Glow) */}
          <div className="absolute top-10 right-6 w-2 h-44 bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none"></div>

          {/* Graduated Jar Volume Measurement Marks (Engraved effect) */}
          <div className="absolute left-7 bottom-24 flex flex-col gap-8 opacity-40 pointer-events-none select-none">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#241910]"></span>
              <span className="text-[9px] font-semibold text-[#241910] tracking-wider">
                FULL OF JOY
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-0.5 bg-[#241910]"></span>
              <span className="text-[9px] font-semibold text-[#241910] tracking-wider">
                HEALING
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#241910]"></span>
              <span className="text-[9px] font-semibold text-[#241910] tracking-wider">
                SPARKLES
              </span>
            </div>
          </div>

          {/* Handwritten Washi Label on Glass */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 z-30 bg-[#fae4d5] px-4 py-1.5 rounded-sm shadow-xs rotate-[-2deg] flex items-center gap-1.5 border border-[#ebd6c7]/70 washi-tape pointer-events-none">
            <Heart className="w-3.5 h-3.5 text-[#715c1c] fill-[#715c1c]" />
            <span className="text-[12px] text-[#241910] font-semibold tracking-wide">
              {memories.length === 0 ? 'Jar is Ready for Stars' : `${memories.length} Little Joys Inside`}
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
                <p className="font-serif text-[15px] font-semibold text-[#241910] max-w-[210px] leading-snug">
                  Your jar is waiting for its first memory
                </p>
                <button
                  type="button"
                  onClick={onOpenAddModal}
                  className="mt-3 px-4 py-1.5 rounded-full bg-[#55624f] text-[#ffffff] hover:bg-[#3e4a38] text-[12px] font-semibold shadow-xs transition-all"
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
                    className={`absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-[#f4dfcf] text-[#241910] text-[11px] font-semibold rounded-full whitespace-nowrap shadow-sm border border-[#ebd6c7] pointer-events-none transition-opacity duration-200 ${
                      isHovered ? 'opacity-100 z-50' : 'opacity-0'
                    }`}
                  >
                    {memory.title}
                  </span>
                </button>
              );
            })
            )}

            {/* Clustered decorative base stars (filling bottom jar volume) */}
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
          </div>
        </div>

        {/* Heavy Wooden Shelf Surface & Soft Ambient Drop Shadow */}
        <div className="w-full max-w-lg h-5 bg-[#ebd6c7] rounded-full shadow-lg -mt-3 relative z-0 flex items-center justify-center border-t border-[#d9ccba]">
          <div className="w-11/12 h-1 bg-[#241910]/10 rounded-full"></div>
        </div>
      </div>

      {/* Surrounding Whimsical Scenery: Pressed Wildflowers & Warm Intention */}
      <div className="absolute bottom-5 left-8 hidden lg:flex items-center gap-1.5 text-[#444841] text-[12px] font-medium opacity-80">
        <Flower2 className="w-4 h-4 text-[#7d5356]" />
        <span>Pressed chamomile & autumn cedar</span>
      </div>
      <div className="absolute bottom-5 right-8 hidden lg:flex items-center gap-1.5 text-[#444841] text-[12px] font-medium opacity-80">
        <Sparkles className="w-4 h-4 text-[#715c1c]" />
        <span>Every star folded with warm intention</span>
      </div>
    </section>
  );
};

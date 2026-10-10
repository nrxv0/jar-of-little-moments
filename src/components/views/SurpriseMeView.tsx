import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Memory } from '../../types';
import { MOODS, STAR_COLORS } from '../../data/constants';
import { OrigamiStar } from '../OrigamiStar';
import { playChime, playFoldSound } from '../../utils/audio';
import { Dices, Sparkles, Loader2, Heart, Flower2 } from 'lucide-react';

interface SurpriseMeViewProps {
  memories: Memory[];
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: () => void;
  onToggleFavorite: (id: string) => void;
}

export const SurpriseMeView: React.FC<SurpriseMeViewProps> = ({
  memories,
  onSelectMemory,
  onOpenAddModal,
  onToggleFavorite,
}) => {
  const [currentMemory, setCurrentMemory] = useState<Memory | null>(null);
  const [isUnfolding, setIsUnfolding] = useState(false);

  // If memories were cleared or current memory deleted, reset currentMemory
  React.useEffect(() => {
    if (currentMemory && !memories.find((m) => m.id === currentMemory.id)) {
      setCurrentMemory(null);
    }
  }, [memories, currentMemory]);

  const handleUnfoldRandom = () => {
    if (memories.length === 0) {
      onOpenAddModal();
      return;
    }
    setIsUnfolding(true);
    playFoldSound();

    setTimeout(() => {
      // Pick random memory, prefer different one if possible
      const available = memories.filter((m) => !currentMemory || m.id !== currentMemory.id);
      const chosen = (available.length > 0 ? available : memories)[
        Math.floor(Math.random() * (available.length > 0 ? available.length : memories.length))
      ];

      setCurrentMemory(chosen);
      setIsUnfolding(false);
      playChime(1.15);

      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.5 },
        colors: ['#FDE092', '#EEB9BB', '#CCE5E8', '#BDCBB3'],
      });
    }, 600);
  };

  const mood = currentMemory ? MOODS[currentMemory.mood] || MOODS.peaceful : null;
  const starColor = currentMemory ? STAR_COLORS[currentMemory.starColor] || STAR_COLORS.butter : null;

  return (
    <div className="max-w-[1000px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col items-center gap-8">
      {/* Header */}
      <div className="text-center pt-4 max-w-xl">
        <div
          className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-[12px] font-semibold mb-2"
          style={{
            backgroundColor: 'var(--theme-accent-badge-bg)',
            color: 'var(--theme-accent-badge-text)',
          }}
        >
          <Dices className="w-4 h-4" />
          <span>A Gentle Surprise From Past Days</span>
        </div>
        <h1
          className="font-serif text-[34px] sm:text-[40px] font-semibold leading-tight transition-colors duration-300"
          style={{ color: 'var(--theme-text-primary)' }}
        >
          Unfold a Random Star
        </h1>
        <p
          className="text-[15px] mt-1 transition-colors duration-300"
          style={{ color: 'var(--theme-text-secondary)' }}
        >
          When today feels heavy or in need of warmth, reach your hand into the jar and open whatever blessing whispers to you first.
        </p>
      </div>

      {/* Interactive Unfolding Altar */}
      <div
        className="w-full max-w-xl rounded-3xl p-8 sm:p-12 border shadow-inner flex flex-col items-center text-center relative overflow-hidden transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-bg-secondary)',
          borderColor: 'var(--theme-border-subtle)',
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-40"
          style={{ backgroundColor: 'var(--theme-accent-warm)' }}
        />

        {!currentMemory ? (
          <div className="flex flex-col items-center py-6 z-10">
            {/* Pulsing floating lucky star */}
            <div
              onClick={() => {
                if (memories.length > 0) handleUnfoldRandom();
                else onOpenAddModal();
              }}
              className="cursor-pointer transform hover:scale-115 transition-all duration-300 animate-float my-4"
              title={memories.length > 0 ? 'Click to unfold' : 'Fold your first star'}
            >
              <OrigamiStar size={96} colorId="butter" glow={true} rotation={14} />
            </div>

            <p
              className="font-serif italic text-[18px] mt-4 mb-6 max-w-sm"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {memories.length === 0
                ? 'Your jar is currently resting empty. Fold a gentle moment to begin filling it with blessings.'
                : `“There are ${memories.length} folded moments sleeping inside your jar. Which one wants to greet you today?”`}
            </p>

            <button
              onClick={() => {
                if (memories.length > 0) handleUnfoldRandom();
                else onOpenAddModal();
              }}
              disabled={isUnfolding}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full text-[15px] font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: 'var(--theme-primary-bg)',
                color: 'var(--theme-primary-text)',
              }}
            >
              {isUnfolding ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              <span>
                {isUnfolding
                  ? 'Unfolding paper...'
                  : memories.length === 0
                  ? 'Fold Your First Star'
                  : 'Reach In & Unfold a Star'}
              </span>
            </button>
          </div>
        ) : (
          /* Unfolded Memory Note Display */
          <div
            className="relative w-full rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-4 text-left border z-10 transition-all duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            {/* Washi Tape */}
            <div
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-36 h-7 rounded-xs shadow-xs flex items-center justify-center rotate-[-1deg] washi-tape border"
              style={{
                backgroundColor: 'var(--theme-washi-bg)',
                borderColor: 'var(--theme-washi-border)',
                color: 'var(--theme-washi-text)',
              }}
            >
              <span className="text-[11px] font-semibold tracking-wider uppercase">
                ✦ unfolded blessing
              </span>
            </div>

            {/* Header info */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                {mood && (
                  <span className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold ${mood.bgClass}`}>
                    {mood.name} {mood.emoji}
                  </span>
                )}
                <span
                  className="text-[12px]"
                  style={{ color: 'var(--theme-text-secondary)' }}
                >
                  {currentMemory.formattedDate}
                </span>
              </div>
              <button
                onClick={() => onToggleFavorite(currentMemory.id)}
                className="hover:scale-110 transition-transform"
                style={{ color: 'var(--theme-accent-warm)' }}
                title="Favorite"
              >
                <Heart
                  className="w-5 h-5"
                  style={{ fill: currentMemory.favorited ? 'currentColor' : 'none' }}
                />
              </button>
            </div>

            {/* Image if available */}
            {currentMemory.imageUrl && (
              <div
                className="w-full h-44 rounded-xl overflow-hidden border"
                style={{
                  backgroundColor: 'var(--theme-bg-card-elevated)',
                  borderColor: 'var(--theme-border-subtle)',
                }}
              >
                <img
                  src={currentMemory.imageUrl}
                  alt={currentMemory.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Note text */}
            <div>
              <h3
                className="font-serif text-[22px] font-semibold"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {currentMemory.title}
              </h3>
              <p
                className="font-serif italic text-[16px] leading-relaxed mt-2 border-l-2 pl-3 py-1"
                style={{
                  color: 'var(--theme-text-secondary)',
                  borderColor: 'var(--theme-accent-warm)',
                }}
              >
                “{currentMemory.body}”
              </p>
            </div>

            {/* Star provenance */}
            <div
              className="p-3 rounded-xl flex items-center justify-between text-[12px] border"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              <div className="flex items-center gap-2">
                <OrigamiStar colorId={currentMemory.starColor} size={22} rotation={10} />
                <span>Origami Star #{currentMemory.starNumber} • {starColor?.name}</span>
              </div>
              {currentMemory.location && (
                <span
                  className="px-2 py-0.5 rounded text-[11px]"
                  style={{
                    backgroundColor: 'var(--theme-bg-card)',
                    color: 'var(--theme-text-primary)',
                  }}
                >
                  📍 {currentMemory.location}
                </span>
              )}
            </div>

            {/* Next buttons */}
            <div
              className="flex items-center justify-between pt-3 border-t"
              style={{ borderColor: 'var(--theme-border-subtle)' }}
            >
              <button
                onClick={() => onSelectMemory(currentMemory)}
                className="text-[13px] hover:underline font-semibold"
                style={{ color: 'var(--theme-primary-bg)' }}
              >
                Open Full Screen Note →
              </button>

              <button
                onClick={handleUnfoldRandom}
                disabled={isUnfolding}
                className="flex items-center gap-1.5 px-5 py-2 rounded-full text-[13px] font-semibold transition-all shadow-xs"
                style={{
                  backgroundColor: 'var(--theme-primary-bg)',
                  color: 'var(--theme-primary-text)',
                }}
              >
                <Dices className="w-4 h-4" />
                <span>Unfold Another Star</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Gentle Affirmation Card */}
      <div
        className="p-6 rounded-2xl border max-w-xl text-center shadow-xs transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-bg-card)',
          borderColor: 'var(--theme-border-subtle)',
        }}
      >
        <Flower2 className="w-6 h-6 mx-auto" style={{ color: 'var(--theme-accent-warm)' }} />
        <p
          className="font-serif italic text-[16px] mt-1 mb-1"
          style={{ color: 'var(--theme-text-primary)' }}
        >
          “May you remember that what brought you peace once still lives within you now.”
        </p>
        <span
          className="text-[12px]"
          style={{ color: 'var(--theme-text-secondary)' }}
        >
          — A note from your sanctuary
        </span>
      </div>
    </div>
  );
};

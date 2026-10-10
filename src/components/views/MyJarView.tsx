import React, { useState, useEffect } from 'react';
import { Memory, JarPersonalization } from '../../types';
import { MemoryJar } from '../MemoryJar';
import { PromptCard } from '../PromptCard';
import { StatsBento } from '../StatsBento';
import { RecentlyUnfolded } from '../RecentlyUnfolded';
import { playChime } from '../../utils/audio';
import { ACCENT_PALETTES } from '../../data/personalization';
import { Sparkles, Dices, BookOpen } from 'lucide-react';

interface MyJarViewProps {
  memories: Memory[];
  personalization: JarPersonalization;
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: (prompt?: string) => void;
  onGoToJournal: () => void;
  onExploreCollections: () => void;
  onUnfoldRandom: () => void;
  onOpenSettings?: () => void;
  onEmptyJar?: () => void;
}

// Generate the date dynamically based on the visitor's local device date & timezone
const getFormattedTodayGreeting = (): string => {
  const now = new Date();
  const dateFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(now);
  return `Hello, little dreamer • Today is ${dateFormatted}`;
};

export const MyJarView: React.FC<MyJarViewProps> = ({
  memories,
  personalization,
  onSelectMemory,
  onOpenAddModal,
  onGoToJournal,
  onExploreCollections,
  onUnfoldRandom,
  onOpenSettings,
  onEmptyJar,
}) => {
  const [todayGreeting, setTodayGreeting] = useState<string>(getFormattedTodayGreeting);

  // Automatically update greeting when date changes (including across midnight) or on tab focus
  useEffect(() => {
    const updateGreeting = () => {
      setTodayGreeting(getFormattedTodayGreeting());
    };

    // Check periodically so midnight rollover updates smoothly
    const intervalId = setInterval(updateGreeting, 30000);

    window.addEventListener('focus', updateGreeting);
    document.addEventListener('visibilitychange', updateGreeting);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('focus', updateGreeting);
      document.removeEventListener('visibilitychange', updateGreeting);
    };
  }, []);

  const paletteConfig = ACCENT_PALETTES[personalization.palette] || ACCENT_PALETTES['warm-cream'];

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col gap-10">
      {/* Warm Hero Header */}
      <section className="relative pt-6 pb-2 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* Dynamic Greeting Pill with local device date & weekday */}
        <div
          className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full shadow-xs mb-3 border transition-colors duration-300"
          style={{
            backgroundColor: paletteConfig.pillBg,
            borderColor: paletteConfig.pillBorder,
          }}
        >
          <Sparkles className="w-4 h-4" style={{ color: paletteConfig.accentDot }} />
          <span
            className="text-[13px] font-semibold transition-colors duration-300"
            style={{ color: paletteConfig.pillText }}
          >
            {todayGreeting}
          </span>
        </div>

        <h1
          className="font-serif text-[38px] sm:text-[48px] font-semibold tracking-tight leading-[1.15] mt-1 mb-2 transition-colors duration-300"
          style={{ color: 'var(--theme-text-primary)' }}
        >
          Some moments are too lovely to let go.
        </h1>

        <p
          className="text-[16px] sm:text-[18px] max-w-xl mx-auto mb-6 leading-relaxed transition-colors duration-300"
          style={{ color: 'var(--theme-text-secondary)' }}
        >
          Tuck away the tender smiles, warm mugs, and quiet triumphs that made today gentler.
        </p>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onOpenAddModal()}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--theme-primary-bg)',
              color: 'var(--theme-primary-text)',
            }}
          >
            <Sparkles className="w-5 h-5" />
            <span>Add a Little Moment</span>
          </button>

          <button
            onClick={() => {
              playChime();
              onUnfoldRandom();
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold shadow-xs hover:shadow-md transition-all transform hover:-translate-y-0.5 border"
            style={{
              backgroundColor: 'var(--theme-primary-container)',
              color: 'var(--theme-primary-container-text)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <Dices className="w-5 h-5" style={{ color: 'var(--theme-accent-warm)' }} />
            <span>Unfold Random Star</span>
          </button>

          <button
            onClick={onGoToJournal}
            className="flex items-center gap-1.5 px-4 py-3 rounded-full text-[14px] font-semibold transition-colors"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            <BookOpen className="w-4 h-4" />
            <span className="underline underline-offset-4 opacity-90">
              Visit My Journal
            </span>
          </button>
        </div>
      </section>

      {/* Visual Centerpiece: The Happiness Memory Jar Shelf */}
      <MemoryJar
        memories={memories}
        personalization={personalization}
        onSelectMemory={onSelectMemory}
        onOpenAddModal={() => onOpenAddModal()}
        onOpenSettings={onOpenSettings}
        onEmptyJar={onEmptyJar}
      />

      {/* Gentle Daily Prompt Banner */}
      <PromptCard onFoldStar={(prompt) => onOpenAddModal(prompt)} />

      {/* Stats Bento Grid: Library Catalog Card Style */}
      <StatsBento memories={memories} />

      {/* Recently Collected Stars (Polaroids pinned on corkboard) */}
      <RecentlyUnfolded
        memories={memories}
        onSelectMemory={onSelectMemory}
        onExploreCollections={onExploreCollections}
      />
    </div>
  );
};

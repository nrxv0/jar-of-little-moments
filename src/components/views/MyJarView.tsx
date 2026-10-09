import React from 'react';
import { Memory } from '../../types';
import { MemoryJar } from '../MemoryJar';
import { PromptCard } from '../PromptCard';
import { StatsBento } from '../StatsBento';
import { RecentlyUnfolded } from '../RecentlyUnfolded';
import { playChime } from '../../utils/audio';

interface MyJarViewProps {
  memories: Memory[];
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: (prompt?: string) => void;
  onGoToJournal: () => void;
  onExploreCollections: () => void;
  onUnfoldRandom: () => void;
}

export const MyJarView: React.FC<MyJarViewProps> = ({
  memories,
  onSelectMemory,
  onOpenAddModal,
  onGoToJournal,
  onExploreCollections,
  onUnfoldRandom,
}) => {
  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col gap-10">
      {/* Warm Hero Header */}
      <section className="relative pt-6 pb-2 flex flex-col items-center text-center max-w-3xl mx-auto">
        {/* Greeting Pill with subtle floating star */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#ffeadb] border border-[#ebd6c7]/60 shadow-xs mb-3 animate-pulse">
          <span className="material-symbols-outlined text-[#715c1c] text-[18px]">
            temp_preferences_custom
          </span>
          <span className="text-[13px] font-semibold text-[#444841]">
            Hello, little dreamer • Today is Thursday, October 24
          </span>
        </div>

        <h1 className="font-serif text-[38px] sm:text-[48px] text-[#241910] font-semibold tracking-tight leading-[1.15] mt-1 mb-2">
          Some moments are too lovely to let go.
        </h1>

        <p className="text-[16px] sm:text-[18px] text-[#444841] max-w-xl mx-auto mb-6 leading-relaxed">
          Tuck away the tender smiles, warm mugs, and quiet triumphs that made today gentler.
        </p>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onOpenAddModal()}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#a9b7a0] text-[#3c4836] hover:bg-[#55624f] hover:text-[#ffffff] text-[14px] font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
            <span>Add a Little Moment</span>
          </button>

          <button
            onClick={() => {
              playChime();
              onUnfoldRandom();
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#ffeadb] text-[#241910] hover:bg-[#fae4d5] text-[14px] font-semibold shadow-xs hover:shadow-md transition-all transform hover:-translate-y-0.5 border border-[#ebd6c7]"
          >
            <span className="material-symbols-outlined text-[20px] text-[#715c1c]">casino</span>
            <span>Unfold Random Star</span>
          </button>

          <button
            onClick={onGoToJournal}
            className="flex items-center gap-1.5 px-4 py-3 rounded-full text-[#7d5356] hover:text-[#241910] text-[14px] font-semibold transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">menu_book</span>
            <span className="underline decoration-[#7d5356]/40 underline-offset-4">
              Visit My Journal
            </span>
          </button>
        </div>
      </section>

      {/* Visual Centerpiece: The Happiness Memory Jar Shelf */}
      <MemoryJar
        memories={memories}
        onSelectMemory={onSelectMemory}
        onOpenAddModal={() => onOpenAddModal()}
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

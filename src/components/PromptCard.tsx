import React, { useState } from 'react';
import { GENTLE_PROMPTS } from '../data/constants';

interface PromptCardProps {
  onFoldStar: (initialPrompt?: string) => void;
}

export const PromptCard: React.FC<PromptCardProps> = ({ onFoldStar }) => {
  const [promptIndex, setPromptIndex] = useState(0);
  const current = GENTLE_PROMPTS[promptIndex % GENTLE_PROMPTS.length];

  const handleNextPrompt = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPromptIndex((prev) => (prev + 1) % GENTLE_PROMPTS.length);
  };

  return (
    <section className="relative rounded-2xl bg-[#fae4d5] p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 overflow-hidden border border-[#ebd6c7]/80">
      {/* Decorative washi tape corner */}
      <div className="absolute -top-3 left-6 w-24 h-6 bg-[#fde092]/80 -rotate-2 rounded-xs shadow-xs pointer-events-none washi-tape"></div>

      <div className="flex items-start sm:items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[#ffffff] flex items-center justify-center text-[#55624f] shadow-xs shrink-0 border border-[#ebd6c7]">
          <span className="material-symbols-outlined text-[26px]">edit_note</span>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#715c1c] uppercase tracking-wider font-semibold">
              {current.title}
            </span>
            <button
              onClick={handleNextPrompt}
              className="text-[#715c1c]/70 hover:text-[#715c1c] text-[11px] underline flex items-center gap-0.5"
              title="Another gentle spark"
            >
              <span className="material-symbols-outlined text-[13px]">refresh</span>
              <span>New spark</span>
            </button>
          </div>
          <p className="font-serif text-[18px] sm:text-[20px] font-semibold text-[#241910] leading-snug mt-0.5">
            {current.prompt}
          </p>
          <p className="text-[13px] text-[#444841] mt-0.5">
            {current.subtext}
          </p>
        </div>
      </div>

      <button
        onClick={() => onFoldStar(current.prompt)}
        className="shrink-0 px-5 py-2.5 rounded-full bg-[#a9b7a0] text-[#3c4836] hover:bg-[#55624f] hover:text-[#ffffff] text-[13px] font-semibold shadow-xs transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
      >
        <span className="material-symbols-outlined text-[18px]">star_border</span>
        <span>Fold a Star Now</span>
      </button>
    </section>
  );
};

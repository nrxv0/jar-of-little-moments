import React, { useState } from 'react';
import { GENTLE_PROMPTS } from '../data/constants';
import { PenLine, RotateCcw, Star } from 'lucide-react';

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
    <section
      className="relative rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 overflow-hidden border transition-colors duration-300"
      style={{
        backgroundColor: 'var(--theme-bg-card-elevated)',
        borderColor: 'var(--theme-border-subtle)',
      }}
    >
      {/* Decorative washi tape corner */}
      <div
        className="absolute -top-3 left-6 w-24 h-6 -rotate-2 rounded-xs shadow-xs pointer-events-none washi-tape"
        style={{
          backgroundColor: 'var(--theme-washi-bg)',
          borderColor: 'var(--theme-washi-border)',
        }}
      />

      <div className="flex items-start sm:items-center gap-4">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shadow-xs shrink-0 border"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
            color: 'var(--theme-accent-warm)',
          }}
        >
          <PenLine className="w-6 h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span
              className="text-[11px] uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-accent-warm)' }}
            >
              {current.title}
            </span>
            <button
              onClick={handleNextPrompt}
              className="text-[11px] underline flex items-center gap-0.5 opacity-80 hover:opacity-100 transition-opacity"
              style={{ color: 'var(--theme-accent-warm)' }}
              title="Another gentle spark"
            >
              <RotateCcw className="w-3 h-3" />
              <span>New spark</span>
            </button>
          </div>
          <p
            className="font-serif text-[18px] sm:text-[20px] font-semibold leading-snug mt-0.5"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            {current.prompt}
          </p>
          <p
            className="text-[13px] mt-0.5"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            {current.subtext}
          </p>
        </div>
      </div>

      <button
        onClick={() => onFoldStar(current.prompt)}
        className="shrink-0 px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-xs transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
        style={{
          backgroundColor: 'var(--theme-primary-bg)',
          color: 'var(--theme-primary-text)',
        }}
      >
        <Star className="w-4 h-4 fill-current text-current" />
        <span>Fold a Star Now</span>
      </button>
    </section>
  );
};


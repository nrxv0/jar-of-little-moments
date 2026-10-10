import React from 'react';
import { Memory } from '../types';
import { MOODS, STAR_COLORS } from '../data/constants';
import { Pin, ChevronRight, Star, Sparkles } from 'lucide-react';

interface RecentlyUnfoldedProps {
  memories: Memory[];
  onSelectMemory: (memory: Memory) => void;
  onExploreCollections: () => void;
}

export const RecentlyUnfolded: React.FC<RecentlyUnfoldedProps> = ({
  memories,
  onSelectMemory,
  onExploreCollections,
}) => {
  // Take top 3 memories with images or recent
  const recentCards = memories.slice(0, 3);

  // Washi tape colors corresponding to positions
  const washiTapes = [
    'bg-[#ffdada]/90', // dusty rose
    'bg-[#d9e7ce]/90', // sage
    'bg-[#fde092]/90', // butter
  ];

  const rotations = ['md:-rotate-1', 'md:rotate-1', 'md:-rotate-1'];

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Pin className="w-5 h-5" style={{ color: 'var(--theme-accent-warm)' }} />
          <h2
            className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight transition-colors duration-300"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Recently Unfolded Blessings
          </h2>
        </div>
        <button
          onClick={onExploreCollections}
          className="text-[13px] font-semibold flex items-center gap-1 transition-opacity opacity-85 hover:opacity-100"
          style={{ color: 'var(--theme-accent-warm)' }}
        >
          <span>Explore All Collections</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {recentCards.length === 0 ? (
        <div
          className="rounded-2xl p-8 text-center border flex flex-col items-center transition-colors duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <Sparkles className="w-8 h-8 mb-2" style={{ color: 'var(--theme-accent-warm)' }} />
          <p
            className="font-serif text-[18px] font-semibold mb-1"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            No folded stars yet
          </p>
          <p
            className="text-[13px] max-w-sm mb-1"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Tuck away today's tender moments and watch your sanctuary fill with folded blessings.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentCards.map((memory, index) => {
          const mood = MOODS[memory.mood] || MOODS.peaceful;
          const starColor = STAR_COLORS[memory.starColor] || STAR_COLORS.butter;
          const rotateClass = rotations[index % rotations.length];

          // Format short date (e.g. "Oct 22")
          const shortDate = memory.formattedDate
            ? memory.formattedDate.replace(/, \d{4}$/, '').replace(/(\w{3})\w+ (\d+)/, '$1 $2')
            : 'Recent';

          return (
            <div
              key={memory.id}
              onClick={() => onSelectMemory(memory)}
              className={`group relative p-4 pt-5 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 transform ${rotateClass} hover:rotate-0 flex flex-col justify-between cursor-pointer border`}
              style={{
                backgroundColor: 'var(--theme-bg-card)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              {/* Washi tape at top */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-xs shadow-xs pointer-events-none washi-tape border"
                style={{
                  backgroundColor: 'var(--theme-washi-bg)',
                  borderColor: 'var(--theme-washi-border)',
                }}
              />

              {/* Photo snippet */}
              <div
                className="w-full h-44 rounded-xl overflow-hidden mb-3.5 border transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-card-elevated)',
                  borderColor: 'var(--theme-border-subtle)',
                }}
              >
                {memory.imageUrl ? (
                  <img
                    src={memory.imageUrl}
                    alt={memory.imageAlt || memory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback gracefully on mobile network drop
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent && !parent.querySelector('.fallback-placeholder')) {
                        const fallback = document.createElement('div');
                        fallback.className = 'fallback-placeholder w-full h-full flex flex-col items-center justify-center p-4 text-center';
                        fallback.style.backgroundColor = 'var(--theme-bg-card-elevated)';
                        fallback.innerHTML = '<span class="font-serif italic text-[14px]" style="color: var(--theme-text-secondary)">Folded with warm light ✧</span>';
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                    <Sparkles className="w-8 h-8 mb-1" style={{ color: 'var(--theme-accent-warm)' }} />
                    <span
                      className="font-serif italic text-[14px]"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      Folded with golden thoughts
                    </span>
                  </div>
                )}
              </div>

              {/* Memory preview */}
              <div className="flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${mood.bgClass}`}
                    >
                      {mood.name}
                    </span>
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      {shortDate}
                    </span>
                  </div>

                  <p
                    className="font-serif text-[18px] sm:text-[19px] font-semibold line-clamp-2 leading-snug"
                    style={{ color: 'var(--theme-text-primary)' }}
                  >
                    “{memory.title}”
                  </p>
                </div>

                <div
                  className="pt-3 mt-2 flex items-center justify-between text-[12px] border-t font-medium"
                  style={{
                    borderColor: 'var(--theme-border-subtle)',
                    color: 'var(--theme-text-secondary)',
                  }}
                >
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-current text-current" style={{ color: 'var(--theme-accent-warm)' }} />
                    <span>{starColor.name}</span>
                  </span>
                  <span
                    className="font-semibold transition-colors flex items-center gap-0.5 hover:underline"
                    style={{ color: 'var(--theme-primary-bg)' }}
                  >
                    <span>Open note</span>
                    <span>→</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}
    </section>
  );
};

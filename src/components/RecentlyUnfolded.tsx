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
          <Pin className="w-5 h-5 text-[#7d5356]" />
          <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#241910] tracking-tight">
            Recently Unfolded Blessings
          </h2>
        </div>
        <button
          onClick={onExploreCollections}
          className="text-[13px] font-semibold text-[#7d5356] hover:text-[#241910] flex items-center gap-1 transition-colors"
        >
          <span>Explore All Collections</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {recentCards.length === 0 ? (
        <div className="bg-[#ffffff] rounded-2xl p-8 text-center border border-[#ebd6c7] flex flex-col items-center">
          <Sparkles className="w-8 h-8 text-[#cab067] mb-2" />
          <p className="font-serif text-[18px] font-semibold text-[#241910] mb-1">
            No folded stars yet
          </p>
          <p className="text-[13px] text-[#444841] max-w-sm mb-1">
            Tuck away today's tender moments and watch your sanctuary fill with folded blessings.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentCards.map((memory, index) => {
          const mood = MOODS[memory.mood] || MOODS.peaceful;
          const starColor = STAR_COLORS[memory.starColor] || STAR_COLORS.butter;
          const washiClass = washiTapes[index % washiTapes.length];
          const rotateClass = rotations[index % rotations.length];

          // Format short date (e.g. "Oct 22")
          const shortDate = memory.formattedDate
            ? memory.formattedDate.replace(/, \d{4}$/, '').replace(/(\w{3})\w+ (\d+)/, '$1 $2')
            : 'Recent';

          return (
            <div
              key={memory.id}
              onClick={() => onSelectMemory(memory)}
              className={`group relative bg-[#ffffff] p-4 pt-5 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 transform ${rotateClass} hover:rotate-0 flex flex-col justify-between cursor-pointer border border-[#ebd6c7]/70`}
            >
              {/* Washi tape at top */}
              <div
                className={`absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 ${washiClass} rounded-xs shadow-xs pointer-events-none washi-tape border border-black/5`}
              ></div>

              {/* Photo snippet */}
              <div className="w-full h-44 rounded-xl overflow-hidden bg-[#ffeadb] mb-3.5 border border-[#ebd6c7]/60">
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
                        fallback.className = 'fallback-placeholder w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#fff1e8] to-[#fae4d5] p-4 text-center';
                        fallback.innerHTML = '<span class="font-serif italic text-[14px] text-[#444841]">Folded with warm light ✧</span>';
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#fff1e8] to-[#fae4d5] p-4 text-center">
                    <Sparkles className="w-8 h-8 text-[#715c1c] mb-1" />
                    <span className="font-serif italic text-[14px] text-[#444841]">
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
                    <span className="text-[11px] text-[#444841] font-medium">
                      {shortDate}
                    </span>
                  </div>

                  <p className="font-serif text-[18px] sm:text-[19px] font-semibold text-[#241910] line-clamp-2 leading-snug">
                    “{memory.title}”
                  </p>
                </div>

                <div className="pt-3 mt-2 flex items-center justify-between text-[#444841] text-[12px] border-t border-[#ebd6c7]/50 font-medium">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#cab067] text-[#cab067]" />
                    <span>{starColor.name}</span>
                  </span>
                  <span className="group-hover:text-[#55624f] font-semibold transition-colors flex items-center gap-0.5 text-[#7d5356]">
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

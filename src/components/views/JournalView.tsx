import React, { useState, useMemo } from 'react';
import { Memory, MoodId, StarColorId } from '../../types';
import { MOODS, STAR_COLORS } from '../../data/constants';
import { OrigamiStar } from '../OrigamiStar';

interface JournalViewProps {
  memories: Memory[];
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: () => void;
  onToggleFavorite: (id: string) => void;
}

export const JournalView: React.FC<JournalViewProps> = ({
  memories,
  onSelectMemory,
  onOpenAddModal,
  onToggleFavorite,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodId | 'all'>('all');
  const [selectedStarColor, setSelectedStarColor] = useState<StarColorId | 'all'>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'chronicle'>('grid');

  const filteredMemories = useMemo(() => {
    return memories.filter((m) => {
      if (onlyFavorites && !m.favorited) return false;
      if (selectedMood !== 'all' && m.mood !== selectedMood) return false;
      if (selectedStarColor !== 'all' && m.starColor !== selectedStarColor) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = m.title.toLowerCase().includes(query);
        const matchesBody = m.body.toLowerCase().includes(query);
        const matchesLocation = m.location?.toLowerCase().includes(query);
        return matchesTitle || matchesBody || matchesLocation;
      }
      return true;
    });
  }, [memories, searchQuery, selectedMood, selectedStarColor, onlyFavorites]);

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col gap-8">
      {/* Page Title & Scrapbook Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b border-[#ebd6c7] pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fde092]/30 text-[#715c1c] text-[12px] font-semibold mb-2">
            <span className="material-symbols-outlined text-[16px]">menu_book</span>
            <span>Your Personal Keepsake Anthology</span>
          </div>
          <h1 className="font-serif text-[32px] sm:text-[38px] font-semibold text-[#241910] leading-tight">
            The Memory Journal
          </h1>
          <p className="text-[14px] text-[#444841]">
            Every little blessing you’ve tucked away, chronicle-bound and preserved in quiet amber.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="self-start sm:self-center flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#a9b7a0] text-[#3c4836] hover:bg-[#55624f] hover:text-[#ffffff] text-[13px] font-semibold shadow-xs transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          <span>Fold New Memory</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-[#ffffff] p-4 sm:p-5 rounded-2xl border border-[#ebd6c7] shadow-xs flex flex-col gap-4">
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Bar */}
          <div className="relative w-full md:flex-1">
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-[#444841] text-[18px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search warm tea, autumn breeze, cozy moments..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#fff8f5] border border-[#ebd6c7] text-[#241910] text-[14px] focus:outline-none focus:border-[#55624f]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-[#444841] hover:text-[#241910]"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>

          {/* Toggle Favorites & View Mode */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-between">
            <button
              onClick={() => setOnlyFavorites(!onlyFavorites)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-semibold border transition-colors ${
                onlyFavorites
                  ? 'bg-[#fdc7c9] text-[#7d5356] border-[#eeb9bb]'
                  : 'bg-[#fff8f5] text-[#444841] border-[#ebd6c7] hover:bg-[#ffeadb]'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {onlyFavorites ? 'favorite' : 'favorite_border'}
              </span>
              <span>Favorites Only</span>
            </button>

            <div className="flex items-center bg-[#fff8f5] border border-[#ebd6c7] rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg text-[16px] transition-colors ${
                  viewMode === 'grid' ? 'bg-[#ffeadb] text-[#241910]' : 'text-[#444841]'
                }`}
                title="Polaroid Grid View"
              >
                <span className="material-symbols-outlined">grid_view</span>
              </button>
              <button
                onClick={() => setViewMode('chronicle')}
                className={`p-1.5 rounded-lg text-[16px] transition-colors ${
                  viewMode === 'chronicle' ? 'bg-[#ffeadb] text-[#241910]' : 'text-[#444841]'
                }`}
                title="Linen Chronicle View"
              >
                <span className="material-symbols-outlined">view_agenda</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mood Filters */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#ebd6c7]/50">
          <span className="text-[11px] font-semibold text-[#444841] uppercase tracking-wider mr-1">
            Mood:
          </span>
          <button
            onClick={() => setSelectedMood('all')}
            className={`px-2.5 py-1 rounded-full text-[12px] font-semibold transition-all ${
              selectedMood === 'all'
                ? 'bg-[#241910] text-[#ffffff]'
                : 'bg-[#fff8f5] text-[#444841] hover:bg-[#fae4d5]'
            }`}
          >
            All Moods
          </button>
          {Object.values(MOODS).map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMood(m.id)}
              className={`px-2.5 py-1 rounded-full text-[12px] font-semibold flex items-center gap-1 transition-all ${
                selectedMood === m.id
                  ? `${m.bgClass} ring-2 ring-black/10 shadow-xs`
                  : 'bg-[#fff8f5] text-[#444841] hover:bg-[#fae4d5]'
              }`}
            >
              <span>{m.emoji}</span>
              <span>{m.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-[13px] text-[#444841] px-1">
        <span>
          Showing <strong>{filteredMemories.length}</strong> folded blessings
        </span>
        {(searchQuery || selectedMood !== 'all' || selectedStarColor !== 'all' || onlyFavorites) && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedMood('all');
              setSelectedStarColor('all');
              setOnlyFavorites(false);
            }}
            className="text-[#7d5356] hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid or Chronicle Feed */}
      {filteredMemories.length === 0 ? (
        <div className="bg-[#ffffff] rounded-2xl p-12 text-center border border-[#ebd6c7] flex flex-col items-center">
          <OrigamiStar size={48} colorId="butter" rotation={15} />
          <h3 className="font-serif text-[20px] font-semibold text-[#241910] mt-3 mb-1">
            No folded stars match your search
          </h3>
          <p className="text-[14px] text-[#444841] max-w-sm mb-4">
            Try choosing a different mood or tuck away a new memory to fold into your jar.
          </p>
          <button
            onClick={onOpenAddModal}
            className="px-5 py-2 rounded-full bg-[#a9b7a0] text-[#3c4836] font-semibold text-[13px]"
          >
            Fold a Star Now
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemories.map((m, index) => {
            const mood = MOODS[m.mood] || MOODS.peaceful;
            const starColor = STAR_COLORS[m.starColor] || STAR_COLORS.butter;

            return (
              <div
                key={m.id}
                onClick={() => onSelectMemory(m)}
                className="group relative bg-[#ffffff] p-4 pt-6 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 border border-[#ebd6c7] flex flex-col justify-between cursor-pointer"
              >
                {/* Washi tape topper */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-xs shadow-xs pointer-events-none washi-tape border border-black/5"
                  style={{
                    backgroundColor: `${starColor.fill}cc`,
                  }}
                ></div>

                {/* Photo if present */}
                {m.imageUrl && (
                  <div className="w-full h-44 rounded-xl overflow-hidden bg-[#ffeadb] mb-3 border border-[#ebd6c7]">
                    <img
                      src={m.imageUrl}
                      alt={m.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="flex flex-col gap-1.5 flex-1">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${mood.bgClass}`}
                    >
                      {mood.name} {mood.emoji}
                    </span>
                    <span className="text-[11px] text-[#444841] font-medium">
                      {m.formattedDate}
                    </span>
                  </div>

                  <h3 className="font-serif text-[18px] sm:text-[20px] font-semibold text-[#241910] leading-snug mt-1">
                    {m.title}
                  </h3>

                  <p className="font-serif italic text-[14px] text-[#444841] line-clamp-3 leading-relaxed">
                    “{m.body}”
                  </p>
                </div>

                {/* Footer details */}
                <div className="pt-3 mt-3 flex items-center justify-between text-[#444841] text-[12px] border-t border-[#ebd6c7]/60">
                  <span className="flex items-center gap-1.5">
                    <OrigamiStar colorId={m.starColor} size={18} rotation={10} />
                    <span className="text-[11px] font-medium">{starColor.name}</span>
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(m.id);
                      }}
                      className="text-[#7d5356] hover:scale-110 transition-transform"
                      title={m.favorited ? 'Favorited' : 'Favorite'}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {m.favorited ? 'favorite' : 'favorite_border'}
                      </span>
                    </button>
                    <span className="text-[#55624f] font-semibold text-[12px] group-hover:underline">
                      Read note →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Chronicle Mode (Long-form scrapbook pages) */
        <div className="flex flex-col gap-6">
          {filteredMemories.map((m) => {
            const mood = MOODS[m.mood] || MOODS.peaceful;
            const starColor = STAR_COLORS[m.starColor] || STAR_COLORS.butter;

            return (
              <div
                key={m.id}
                onClick={() => onSelectMemory(m)}
                className="relative bg-[#ffffff] p-6 sm:p-8 rounded-2xl border border-[#ebd6c7] shadow-xs hover:shadow-md transition-shadow cursor-pointer flex flex-col md:flex-row gap-6 items-start"
              >
                {/* Washi corner */}
                <div
                  className="absolute -top-3 left-8 w-24 h-6 rounded-xs shadow-xs pointer-events-none washi-tape"
                  style={{ backgroundColor: `${starColor.fill}cc` }}
                ></div>

                {m.imageUrl && (
                  <div className="w-full md:w-56 h-48 rounded-xl overflow-hidden bg-[#ffeadb] shrink-0 border border-[#ebd6c7]">
                    <img src={m.imageUrl} alt={m.title} className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${mood.bgClass}`}>
                        {mood.name} {mood.emoji}
                      </span>
                      <span className="text-[12px] text-[#444841]">
                        {m.formattedDate} {m.time ? `• ${m.time}` : ''}
                      </span>
                      {m.location && (
                        <span className="text-[11px] bg-[#fff1e8] text-[#715c1c] px-2 py-0.5 rounded-full">
                          📍 {m.location}
                        </span>
                      )}
                    </div>

                    <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#241910] mb-2">
                      {m.title}
                    </h2>

                    <p className="font-serif italic text-[16px] text-[#444841] leading-relaxed">
                      “{m.body}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#ebd6c7]/50 text-[12px] text-[#444841]">
                    <span className="flex items-center gap-2">
                      <OrigamiStar colorId={m.starColor} size={22} rotation={12} />
                      <span>Origami Star #{m.starNumber} • {starColor.name}</span>
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(m.id);
                      }}
                      className="text-[#7d5356] flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[16px]">
                        {m.favorited ? 'favorite' : 'favorite_border'}
                      </span>
                      <span>{m.favorited ? 'In Favorites' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

import React, { useState, useMemo } from 'react';
import { Memory, MoodId, StarColorId } from '../../types';
import { MOODS, STAR_COLORS } from '../../data/constants';
import { OrigamiStar } from '../OrigamiStar';
import { BookOpen, PlusCircle, Search, X, Heart, LayoutGrid, List } from 'lucide-react';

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
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b pb-6 transition-colors"
        style={{ borderColor: 'var(--theme-border-subtle)' }}
      >
        <div>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold mb-2"
            style={{
              backgroundColor: 'var(--theme-accent-badge-bg)',
              color: 'var(--theme-accent-badge-text)',
            }}
          >
            <BookOpen className="w-4 h-4" />
            <span>Your Personal Keepsake Anthology</span>
          </div>
          <h1
            className="font-serif text-[32px] sm:text-[38px] font-semibold leading-tight transition-colors duration-300"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            The Memory Journal
          </h1>
          <p
            className="text-[14px] transition-colors duration-300"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Every little blessing you’ve tucked away, chronicle-bound and preserved in quiet amber.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="self-start sm:self-center flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-xs transition-all"
          style={{
            backgroundColor: 'var(--theme-primary-bg)',
            color: 'var(--theme-primary-text)',
          }}
        >
          <PlusCircle className="w-4 h-4" />
          <span>Fold New Memory</span>
        </button>
      </div>

      {/* Search & Filter Toolbar */}
      <div
        className="p-4 sm:p-5 rounded-2xl border shadow-xs flex flex-col gap-4 transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-bg-card)',
          borderColor: 'var(--theme-border-subtle)',
        }}
      >
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search Bar */}
          <div className="relative w-full md:flex-1">
            <Search
              className="absolute left-3 top-2.5 w-4 h-4"
              style={{ color: 'var(--theme-text-secondary)' }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search warm tea, autumn breeze, cozy moments..."
              className="w-full pl-9 pr-4 py-2 rounded-xl text-[14px] focus:outline-none transition-colors border"
              style={{
                backgroundColor: 'var(--theme-bg-input)',
                borderColor: 'var(--theme-border-input)',
                color: 'var(--theme-text-primary)',
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 hover:opacity-100 opacity-70"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Toggle Favorites & View Mode */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-between">
            <button
              onClick={() => setOnlyFavorites(!onlyFavorites)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-semibold border transition-colors"
              style={{
                backgroundColor: onlyFavorites ? 'var(--theme-accent-soft)' : 'var(--theme-bg-secondary)',
                color: onlyFavorites ? 'var(--theme-text-primary)' : 'var(--theme-text-secondary)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              <Heart
                className="w-4 h-4"
                style={{
                  fill: onlyFavorites ? 'currentColor' : 'none',
                }}
              />
              <span>Favorites Only</span>
            </button>

            <div
              className="flex items-center border rounded-xl p-1"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              <button
                onClick={() => setViewMode('grid')}
                className="p-1.5 rounded-lg text-[16px] transition-colors"
                style={{
                  backgroundColor: viewMode === 'grid' ? 'var(--theme-bg-card-elevated)' : 'transparent',
                  color: 'var(--theme-text-primary)',
                }}
                title="Polaroid Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('chronicle')}
                className="p-1.5 rounded-lg text-[16px] transition-colors"
                style={{
                  backgroundColor: viewMode === 'chronicle' ? 'var(--theme-bg-card-elevated)' : 'transparent',
                  color: 'var(--theme-text-primary)',
                }}
                title="Linen Chronicle View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mood Filters */}
        <div
          className="flex flex-wrap items-center gap-1.5 pt-2 border-t"
          style={{ borderColor: 'var(--theme-border-subtle)' }}
        >
          <span
            className="text-[11px] font-semibold uppercase tracking-wider mr-1"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Mood:
          </span>
          <button
            onClick={() => setSelectedMood('all')}
            className="px-2.5 py-1 rounded-full text-[12px] font-semibold transition-all"
            style={{
              backgroundColor: selectedMood === 'all' ? 'var(--theme-primary-bg)' : 'var(--theme-bg-secondary)',
              color: selectedMood === 'all' ? 'var(--theme-primary-text)' : 'var(--theme-text-secondary)',
            }}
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
                  : ''
              }`}
              style={{
                backgroundColor: selectedMood === m.id ? undefined : 'var(--theme-bg-secondary)',
                color: selectedMood === m.id ? undefined : 'var(--theme-text-secondary)',
              }}
            >
              <span>{m.emoji}</span>
              <span>{m.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div
        className="flex items-center justify-between text-[13px] px-1"
        style={{ color: 'var(--theme-text-secondary)' }}
      >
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
            className="hover:underline font-semibold"
            style={{ color: 'var(--theme-accent-warm)' }}
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid or Chronicle Feed */}
      {filteredMemories.length === 0 ? (
        <div
          className="rounded-2xl p-12 text-center border flex flex-col items-center transition-colors duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <OrigamiStar size={48} colorId="butter" rotation={15} />
          <h3
            className="font-serif text-[20px] font-semibold mt-3 mb-1"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            No folded stars match your search
          </h3>
          <p
            className="text-[14px] max-w-sm mb-4"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Try choosing a different mood or tuck away a new memory to fold into your jar.
          </p>
          <button
            onClick={onOpenAddModal}
            className="px-5 py-2 rounded-full font-semibold text-[13px]"
            style={{
              backgroundColor: 'var(--theme-primary-bg)',
              color: 'var(--theme-primary-text)',
            }}
          >
            Fold a Star Now
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemories.map((m) => {
            const mood = MOODS[m.mood] || MOODS.peaceful;
            const starColor = STAR_COLORS[m.starColor] || STAR_COLORS.butter;

            return (
              <div
                key={m.id}
                onClick={() => onSelectMemory(m)}
                className="group relative p-4 pt-6 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 border flex flex-col justify-between cursor-pointer"
                style={{
                  backgroundColor: 'var(--theme-bg-card)',
                  borderColor: 'var(--theme-border-subtle)',
                }}
              >
                {/* Washi tape topper */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-xs shadow-xs pointer-events-none washi-tape border border-black/5"
                  style={{
                    backgroundColor: `${starColor.fill}cc`,
                  }}
                />

                {/* Photo if present */}
                {m.imageUrl && (
                  <div
                    className="w-full h-44 rounded-xl overflow-hidden mb-3 border"
                    style={{
                      backgroundColor: 'var(--theme-bg-card-elevated)',
                      borderColor: 'var(--theme-border-subtle)',
                    }}
                  >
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
                    <span
                      className="text-[11px] font-medium"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      {m.formattedDate}
                    </span>
                  </div>

                  <h3
                    className="font-serif text-[18px] sm:text-[20px] font-semibold leading-snug mt-1"
                    style={{ color: 'var(--theme-text-primary)' }}
                  >
                    {m.title}
                  </h3>

                  <p
                    className="font-serif italic text-[14px] line-clamp-3 leading-relaxed"
                    style={{ color: 'var(--theme-text-secondary)' }}
                  >
                    “{m.body}”
                  </p>
                </div>

                {/* Footer details */}
                <div
                  className="pt-3 mt-3 flex items-center justify-between text-[12px] border-t"
                  style={{
                    borderColor: 'var(--theme-border-subtle)',
                    color: 'var(--theme-text-secondary)',
                  }}
                >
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
                      className="hover:scale-110 transition-transform"
                      style={{ color: 'var(--theme-accent-warm)' }}
                      title={m.favorited ? 'Favorited' : 'Favorite'}
                    >
                      <Heart
                        className="w-4 h-4"
                        style={{
                          fill: m.favorited ? 'currentColor' : 'none',
                        }}
                      />
                    </button>
                    <span
                      className="font-semibold text-[12px] group-hover:underline"
                      style={{ color: 'var(--theme-primary-bg)' }}
                    >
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
                className="relative p-6 sm:p-8 rounded-2xl border shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col md:flex-row gap-6 items-start"
                style={{
                  backgroundColor: 'var(--theme-bg-card)',
                  borderColor: 'var(--theme-border-subtle)',
                }}
              >
                {/* Washi corner */}
                <div
                  className="absolute -top-3 left-8 w-24 h-6 rounded-xs shadow-xs pointer-events-none washi-tape"
                  style={{ backgroundColor: `${starColor.fill}cc` }}
                />

                {m.imageUrl && (
                  <div
                    className="w-full md:w-56 h-48 rounded-xl overflow-hidden shrink-0 border"
                    style={{
                      backgroundColor: 'var(--theme-bg-card-elevated)',
                      borderColor: 'var(--theme-border-subtle)',
                    }}
                  >
                    <img src={m.imageUrl} alt={m.title} className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${mood.bgClass}`}>
                        {mood.name} {mood.emoji}
                      </span>
                      <span
                        className="text-[12px]"
                        style={{ color: 'var(--theme-text-secondary)' }}
                      >
                        {m.formattedDate} {m.time ? `• ${m.time}` : ''}
                      </span>
                      {m.location && (
                        <span
                          className="text-[11px] px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: 'var(--theme-bg-card-elevated)',
                            color: 'var(--theme-accent-warm)',
                          }}
                        >
                          📍 {m.location}
                        </span>
                      )}
                    </div>

                    <h2
                      className="font-serif text-[22px] sm:text-[24px] font-semibold mb-2"
                      style={{ color: 'var(--theme-text-primary)' }}
                    >
                      {m.title}
                    </h2>

                    <p
                      className="font-serif italic text-[16px] leading-relaxed"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      “{m.body}”
                    </p>
                  </div>

                  <div
                    className="flex items-center justify-between pt-4 mt-4 border-t text-[12px]"
                    style={{
                      borderColor: 'var(--theme-border-subtle)',
                      color: 'var(--theme-text-secondary)',
                    }}
                  >
                    <span className="flex items-center gap-2">
                      <OrigamiStar colorId={m.starColor} size={22} rotation={12} />
                      <span>Origami Star #{m.starNumber} • {starColor.name}</span>
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(m.id);
                      }}
                      className="flex items-center gap-1"
                      style={{ color: 'var(--theme-accent-warm)' }}
                    >
                      <Heart
                        className="w-4 h-4"
                        style={{ fill: m.favorited ? 'currentColor' : 'none' }}
                      />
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

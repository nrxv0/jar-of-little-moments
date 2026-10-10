import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Memory, MoodId, StarColorId, Collection } from '../types';
import { MOODS, STAR_COLORS, AESTHETIC_PHOTOS } from '../data/constants';
import { OrigamiStar } from './OrigamiStar';
import { playFoldSound, playStarDrop } from '../utils/audio';
import { X, MapPin, ImagePlus, Sparkles, Loader2 } from 'lucide-react';

interface AddMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddMemory: (memory: Memory) => void;
  initialPrompt?: string;
  totalCurrentStars: number;
  collections: Collection[];
}

export const AddMemoryModal: React.FC<AddMemoryModalProps> = ({
  isOpen,
  onClose,
  onAddMemory,
  initialPrompt,
  totalCurrentStars,
  collections,
}) => {
  const [title, setTitle] = useState(initialPrompt || '');
  const [body, setBody] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodId>('peaceful');
  const [selectedColor, setSelectedColor] = useState<StarColorId>('butter');
  const [selectedCollection, setSelectedCollection] = useState(collections[0]?.id || '');
  const [location, setLocation] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState<string>(AESTHETIC_PHOTOS[0].url);
  const [isFolding, setIsFolding] = useState(false);

  if (!isOpen) return null;

  const handleFoldAndSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !body.trim()) return;

    setIsFolding(true);
    playFoldSound();

    const today = new Date();
    const formatted = today.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    // Fire gentle pastel confetti
    setTimeout(() => {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FDE092', '#EEB9BB', '#BDCBB3', '#E8D5F2', '#CCE5E8'],
        disableForReducedMotion: true,
      });
      playStarDrop();
    }, 400);

    setTimeout(() => {
      const newMemory: Memory = {
        id: `mem-${Date.now()}`,
        starNumber: totalCurrentStars + 1,
        title: title.trim() || 'A Quiet Little Wonder',
        body: body.trim() || 'A gentle moment held softly in the heart.',
        mood: selectedMood,
        starColor: selectedColor,
        date: today.toISOString().split('T')[0],
        formattedDate: formatted,
        time: today.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        location: location.trim() || undefined,
        imageUrl: selectedPhoto || undefined,
        collectionId: selectedCollection || undefined,
        favorited: false,
        unfoldedCount: 0,
        xOffset: 20 + Math.floor(Math.random() * 55),
        yOffset: 25 + Math.floor(Math.random() * 55),
        rotation: Math.floor(Math.random() * 80) - 40,
        scale: 1.05 + Math.random() * 0.15,
      };

      onAddMemory(newMemory);
      setIsFolding(false);
      onClose();
      // Reset form
      setTitle('');
      setBody('');
      setLocation('');
    }, 850);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setSelectedPhoto(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-2xl rounded-2xl shadow-2xl p-6 sm:p-8 my-8 border transition-all duration-300 ${
          isFolding ? 'scale-90 opacity-80' : 'scale-100 opacity-100'
        }`}
        style={{
          backgroundColor: 'var(--theme-bg-card)',
          borderColor: 'var(--theme-border-subtle)',
          color: 'var(--theme-text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Washi tape strip on top */}
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-44 h-7 backdrop-blur-xs rounded-xs shadow-xs flex items-center justify-center rotate-[-1deg] pointer-events-none washi-tape border"
          style={{
            backgroundColor: 'var(--theme-washi-bg)',
            borderColor: 'var(--theme-washi-border)',
            color: 'var(--theme-washi-text)',
          }}
        >
          <span className="text-[11px] font-semibold tracking-widest uppercase">
            ✧ fold a lucky star
          </span>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:rotate-90 border"
          style={{
            backgroundColor: 'var(--theme-bg-secondary)',
            borderColor: 'var(--theme-border-subtle)',
            color: 'var(--theme-text-secondary)',
          }}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5 pt-1">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center shadow-xs border"
            style={{
              backgroundColor: 'var(--theme-bg-card-elevated)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <OrigamiStar colorId={selectedColor} size={32} rotation={12} />
          </div>
          <div>
            <h2
              className="font-serif text-[22px] sm:text-[24px] font-semibold leading-tight"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Tuck Away a Gentle Memory
            </h2>
            <p
              className="text-[13px]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Fold this moment into Star #{totalCurrentStars + 1} and drop it softly into your jar.
            </p>
          </div>
        </div>

        <form onSubmit={handleFoldAndSave} className="flex flex-col gap-5">
          {/* Paper Color Strip Selector */}
          <div>
            <label
              className="block text-[12px] font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Choose Origami Paper Color
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {Object.values(STAR_COLORS).map((star) => {
                const isSelected = selectedColor === star.id;
                return (
                  <button
                    type="button"
                    key={star.id}
                    onClick={() => {
                      playFoldSound();
                      setSelectedColor(star.id);
                    }}
                    className="flex items-center gap-2 p-2 rounded-xl border text-left transition-all"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--theme-bg-card-elevated)'
                        : 'var(--theme-bg-secondary)',
                      borderColor: isSelected
                        ? 'var(--theme-primary-bg)'
                        : 'var(--theme-border-subtle)',
                      boxShadow: isSelected ? '0 0 0 2px var(--theme-focus-ring)' : 'none',
                    }}
                  >
                    <OrigamiStar colorId={star.id} size={22} rotation={10} />
                    <div className="overflow-hidden">
                      <div
                        className="text-[12px] font-semibold truncate"
                        style={{ color: 'var(--theme-text-primary)' }}
                      >
                        {star.name.replace(' Star', '')}
                      </div>
                      <div
                        className="text-[10px] truncate"
                        style={{ color: 'var(--theme-text-secondary)' }}
                      >
                        {star.meaning.split(',')[0]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mood Pill Selector */}
          <div>
            <label
              className="block text-[12px] font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              How did this moment feel?
            </label>
            <div className="flex flex-wrap gap-1.5">
              {Object.values(MOODS).map((m) => {
                const isSelected = selectedMood === m.id;
                return (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setSelectedMood(m.id)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-semibold flex items-center gap-1.5 transition-all ${
                      isSelected
                        ? `${m.bgClass} ring-2 ring-[var(--theme-accent-warm)] shadow-xs scale-105`
                        : 'border'
                    }`}
                    style={
                      !isSelected
                        ? {
                            backgroundColor: 'var(--theme-bg-secondary)',
                            borderColor: 'var(--theme-border-subtle)',
                            color: 'var(--theme-text-secondary)',
                          }
                        : undefined
                    }
                  >
                    <span>{m.emoji}</span>
                    <span>{m.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title & Body Inputs */}
          <div className="flex flex-col gap-3">
            <div>
              <label
                className="block text-[12px] font-semibold uppercase tracking-wider mb-1"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Memory Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Steaming mug by the misty bay window..."
                className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] focus:outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-input)',
                  borderColor: 'var(--theme-border-input)',
                  color: 'var(--theme-text-primary)',
                }}
              />
            </div>

            <div>
              <label
                className="block text-[12px] font-semibold uppercase tracking-wider mb-1"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                The Story / What made you smile?
              </label>
              <textarea
                rows={3}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write the little sights, warm aromas, kind words, or quiet feelings you want to remember forever..."
                className="w-full px-3.5 py-2.5 rounded-xl border text-[15px] focus:outline-none resize-none font-serif italic transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-input)',
                  borderColor: 'var(--theme-border-input)',
                  color: 'var(--theme-text-primary)',
                }}
              ></textarea>
            </div>
          </div>

          {/* Location & Collection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                className="block text-[12px] font-semibold uppercase tracking-wider mb-1"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Where did this take place? (Optional)
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-3 top-2.5 w-4 h-4"
                  style={{ color: 'var(--theme-text-secondary)' }}
                />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Attic balcony, Park bench"
                  className="w-full pl-9 pr-3 py-2 rounded-xl border text-[13px] focus:outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--theme-bg-input)',
                    borderColor: 'var(--theme-border-input)',
                    color: 'var(--theme-text-primary)',
                  }}
                />
              </div>
            </div>

            <div>
              <label
                className="block text-[12px] font-semibold uppercase tracking-wider mb-1"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Scrapbook Collection
              </label>
              <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-[13px] focus:outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-input)',
                  borderColor: 'var(--theme-border-input)',
                  color: 'var(--theme-text-primary)',
                }}
              >
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
                <option value="">No Collection (Uncategorized)</option>
              </select>
            </div>
          </div>

          {/* Aesthetic Polaroid Photo Selector */}
          <div>
            <label
              className="block text-[12px] font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Attach a Polaroid Memory Photo
            </label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {AESTHETIC_PHOTOS.map((photo, i) => {
                const isSelected = selectedPhoto === photo.url;
                return (
                  <div
                    key={i}
                    onClick={() => setSelectedPhoto(photo.url)}
                    className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 cursor-pointer border-2 transition-all"
                    style={{
                      borderColor: isSelected
                        ? 'var(--theme-primary-bg)'
                        : 'var(--theme-border-subtle)',
                      boxShadow: isSelected ? '0 0 0 2px var(--theme-focus-ring)' : 'none',
                    }}
                  >
                    <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                    {isSelected && (
                      <span
                        className="absolute top-1 right-1 rounded-full w-4 h-4 flex items-center justify-center text-[10px]"
                        style={{
                          backgroundColor: 'var(--theme-primary-bg)',
                          color: 'var(--theme-primary-text)',
                        }}
                      >
                        ✓
                      </span>
                    )}
                  </div>
                );
              })}

              {/* Upload Custom photo button */}
              <label
                className="relative w-20 h-20 rounded-lg shrink-0 border-2 border-dashed cursor-pointer flex flex-col items-center justify-center text-center p-1 transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-secondary)',
                  borderColor: 'var(--theme-border-strong)',
                  color: 'var(--theme-accent-warm)',
                }}
              >
                <ImagePlus className="w-5 h-5" />
                <span className="text-[10px] font-semibold leading-tight mt-0.5">Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Submit Actions */}
          <div
            className="flex items-center justify-between pt-3 border-t"
            style={{ borderColor: 'var(--theme-border-subtle)' }}
          >
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-[13px] font-semibold transition-colors border"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isFolding}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full text-[14px] font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--theme-primary-bg)',
                color: 'var(--theme-primary-text)',
              }}
            >
              {isFolding ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              <span>{isFolding ? 'Folding Star...' : 'Fold & Tuck into Jar'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

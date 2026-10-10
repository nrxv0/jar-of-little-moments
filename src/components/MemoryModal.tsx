import React from 'react';
import { Memory } from '../types';
import { MOODS, STAR_COLORS } from '../data/constants';
import { OrigamiStar } from './OrigamiStar';
import { playFoldSound } from '../utils/audio';
import { X, Clock, Heart, Star, MapPin, ArrowRight } from 'lucide-react';

interface MemoryModalProps {
  memory: Memory | null;
  onClose: () => void;
  onGoToJournal?: () => void;
  onToggleFavorite?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const MemoryModal: React.FC<MemoryModalProps> = ({
  memory,
  onClose,
  onGoToJournal,
  onToggleFavorite,
  onDelete,
}) => {
  if (!memory) return null;

  const mood = MOODS[memory.mood] || MOODS.peaceful;
  const starColor = STAR_COLORS[memory.starColor] || STAR_COLORS.butter;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-4 border transform transition-all duration-300 scale-100"
        style={{
          backgroundColor: 'var(--theme-bg-card)',
          borderColor: 'var(--theme-border-subtle)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Washi Tape element over top-center */}
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-36 h-7 rounded-xs shadow-xs flex items-center justify-center rotate-[-1.5deg] pointer-events-none border washi-tape"
          style={{
            backgroundColor: 'var(--theme-washi-bg)',
            borderColor: 'var(--theme-washi-border)',
            color: 'var(--theme-washi-text)',
          }}
        >
          <span className="text-[11px] font-semibold tracking-widest uppercase opacity-90">
            ✿ sweet memory
          </span>
        </div>

        {/* Close button */}
        <button
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:rotate-90 shadow-xs border"
          style={{
            backgroundColor: 'var(--theme-bg-secondary)',
            borderColor: 'var(--theme-border-subtle)',
            color: 'var(--theme-text-secondary)',
          }}
          onClick={() => {
            playFoldSound();
            onClose();
          }}
          title="Close note"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Content Header */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center flex-wrap gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold flex items-center gap-1.5 ${mood.bgClass}`}
            >
              <span>{mood.emoji}</span>
              <span>{mood.name}</span>
            </span>
            <span
              className="text-[12px] font-medium flex items-center gap-1 px-2.5 py-0.5 rounded-full border"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-secondary)',
              }}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{memory.formattedDate}</span>
            </span>
          </div>

          <div className="flex items-center gap-1">
            {onToggleFavorite && (
              <button
                onClick={() => onToggleFavorite(memory.id)}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                style={{
                  color: 'var(--theme-accent-warm)',
                }}
                title={memory.favorited ? 'Favorited' : 'Add to favorites'}
              >
                <Heart
                  className="w-5 h-5"
                  style={{
                    fill: memory.favorited ? 'currentColor' : 'none',
                  }}
                />
              </button>
            )}
            <div style={{ color: 'var(--theme-accent-warm)' }} className="flex items-center" title="Origami Star">
              <Star className="w-5 h-5 fill-current text-current" />
            </div>
          </div>
        </div>

        {/* Optional Attached Polaroid image */}
        {memory.imageUrl && (
          <div
            className="relative w-full h-48 rounded-xl overflow-hidden border shadow-inner group"
            style={{
              backgroundColor: 'var(--theme-bg-card-elevated)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <img
              src={memory.imageUrl}
              alt={memory.imageAlt || memory.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            {memory.location && (
              <span className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-xs text-[#ffffff] px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {memory.location}
              </span>
            )}
          </div>
        )}

        {/* Note Body */}
        <div className="flex flex-col gap-1.5 pt-1">
          <h3
            className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight leading-snug"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            {memory.title}
          </h3>
          <p
            className="font-serif italic text-[16px] sm:text-[18px] leading-relaxed pt-1 p-3 rounded-lg border-l-2"
            style={{
              backgroundColor: 'var(--theme-bg-secondary)',
              borderColor: 'var(--theme-accent-warm)',
              color: 'var(--theme-text-secondary)',
            }}
          >
            “{memory.body}”
          </p>
        </div>

        {/* Polaroids / Small details inside note */}
        <div
          className="p-3.5 rounded-xl flex items-center justify-between mt-1 border"
          style={{
            backgroundColor: 'var(--theme-bg-secondary)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-xs shrink-0 border"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              <OrigamiStar colorId={memory.starColor} size={28} rotation={12} />
            </div>
            <div>
              <div
                className="text-[13px] font-semibold"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                Origami Star #{memory.starNumber}
              </div>
              <div
                className="text-[11px]"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Folded with {starColor.name.toLowerCase()} paper • {starColor.meaning}
              </div>
            </div>
          </div>
          {memory.location && (
            <span
              className="text-[11px] px-2.5 py-1 rounded-full font-medium hidden sm:inline border"
              style={{
                backgroundColor: 'var(--theme-bg-card)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-primary)',
              }}
            >
              {memory.location}
            </span>
          )}
        </div>

        {/* Actions */}
        <div
          className="flex items-center justify-between pt-2 border-t"
          style={{ borderColor: 'var(--theme-border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <button
              className="px-4 py-2 rounded-full text-[13px] font-semibold transition-colors border"
              style={{
                backgroundColor: 'var(--theme-primary-container)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-primary-container-text)',
              }}
              onClick={() => {
                playFoldSound();
                onClose();
              }}
            >
              Keep Tucked In Jar
            </button>
            {onDelete && (
              <button
                className="hover:underline text-[12px] px-2 py-1 transition-colors opacity-80 hover:opacity-100"
                style={{ color: 'var(--theme-text-muted)' }}
                onClick={() => {
                  if (window.confirm('Gently release this star from the jar?')) {
                    onDelete(memory.id);
                    onClose();
                  }
                }}
                title="Remove star"
              >
                Release Star
              </button>
            )}
          </div>

          {onGoToJournal && (
            <button
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold transition-all shadow-xs"
              style={{
                backgroundColor: 'var(--theme-primary-bg)',
                color: 'var(--theme-primary-text)',
              }}
              onClick={() => {
                onClose();
                onGoToJournal();
              }}
            >
              <span>Read in Full Journal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

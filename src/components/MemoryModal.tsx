import React from 'react';
import { Memory } from '../types';
import { MOODS, STAR_COLORS } from '../data/constants';
import { OrigamiStar } from './OrigamiStar';
import { playFoldSound } from '../utils/audio';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241910]/40 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#ffffff] rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-4 border border-[#ebd6c7]/80 transform transition-all duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Washi Tape element over top-center */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-36 h-7 bg-[#fdc7c9]/90 backdrop-blur-xs rounded-xs shadow-xs flex items-center justify-center rotate-[-1.5deg] pointer-events-none border border-[#eeb9bb]/60 washi-tape">
          <span className="text-[11px] font-semibold text-[#7d5356] tracking-widest uppercase opacity-85">
            ✿ sweet memory
          </span>
        </div>

        {/* Close button */}
        <button
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#fae4d5] hover:bg-[#f4dfcf] text-[#444841] flex items-center justify-center transition-transform hover:rotate-90 shadow-xs"
          onClick={() => {
            playFoldSound();
            onClose();
          }}
          title="Close note"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>

        {/* Modal Content Header */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center flex-wrap gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold flex items-center gap-1 ${mood.bgClass}`}
            >
              <span className="material-symbols-outlined text-[14px]">{mood.icon}</span>
              <span>{mood.name} {mood.emoji}</span>
            </span>
            <span className="text-[12px] text-[#444841] font-medium flex items-center gap-1 bg-[#fff1e8] px-2.5 py-0.5 rounded-full">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>{memory.formattedDate}</span>
            </span>
          </div>

          <div className="flex items-center gap-1">
            {onToggleFavorite && (
              <button
                onClick={() => onToggleFavorite(memory.id)}
                className="w-8 h-8 rounded-full hover:bg-[#ffeadb] flex items-center justify-center text-[#7d5356] transition-colors"
                title={memory.favorited ? 'Favorited' : 'Add to favorites'}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {memory.favorited ? 'favorite' : 'favorite_border'}
                </span>
              </button>
            )}
            <div className="text-[#cab067] flex items-center" title="Origami Star">
              <span className="material-symbols-outlined text-[20px]">star</span>
            </div>
          </div>
        </div>

        {/* Optional Attached Polaroid image */}
        {memory.imageUrl && (
          <div className="relative w-full h-48 rounded-xl overflow-hidden bg-[#ffeadb] border border-[#ebd6c7] shadow-inner group">
            <img
              src={memory.imageUrl}
              alt={memory.imageAlt || memory.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {memory.location && (
              <span className="absolute bottom-2 left-2 bg-[#241910]/70 backdrop-blur-xs text-[#ffffff] px-2.5 py-1 rounded text-[11px] font-medium flex items-center gap-1">
                <span className="material-symbols-outlined text-[12px]">location_on</span>
                {memory.location}
              </span>
            )}
          </div>
        )}

        {/* Note Body */}
        <div className="flex flex-col gap-1.5 pt-1">
          <h3 className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#241910] tracking-tight leading-snug">
            {memory.title}
          </h3>
          <p className="font-serif italic text-[16px] sm:text-[18px] text-[#444841] leading-relaxed pt-1 bg-[#fff8f5]/60 p-3 rounded-lg border-l-2 border-[#cab067]">
            “{memory.body}”
          </p>
        </div>

        {/* Polaroids / Small details inside note */}
        <div className="bg-[#fff1e8] p-3.5 rounded-xl flex items-center justify-between mt-1 border border-[#ebd6c7]/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#fde092] flex items-center justify-center text-[#715c1c] shadow-xs shrink-0">
              <OrigamiStar colorId={memory.starColor} size={28} rotation={12} />
            </div>
            <div>
              <div className="text-[13px] text-[#241910] font-semibold">
                Origami Star #{memory.starNumber}
              </div>
              <div className="text-[11px] text-[#444841]">
                Folded with {starColor.name.toLowerCase()} paper • {starColor.meaning}
              </div>
            </div>
          </div>
          {memory.location && (
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#fae4d5] text-[#241910] font-medium hidden sm:inline">
              {memory.location}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-[#ebd6c7]/40">
          <div className="flex items-center gap-2">
            <button
              className="px-4 py-2 rounded-full bg-[#ffeadb] text-[#444841] text-[13px] font-semibold hover:bg-[#fae4d5] transition-colors"
              onClick={() => {
                playFoldSound();
                onClose();
              }}
            >
              Keep Tucked In Jar
            </button>
            {onDelete && (
              <button
                className="text-[#7d5356] hover:text-[#ba1a1a] text-[12px] px-2 py-1 transition-colors"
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
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#a9b7a0] text-[#3c4836] hover:bg-[#55624f] hover:text-[#ffffff] text-[13px] font-semibold transition-all shadow-xs"
              onClick={() => {
                onClose();
                onGoToJournal();
              }}
            >
              <span>Read in Full Journal</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

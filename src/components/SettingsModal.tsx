import React, { useState } from 'react';
import { Memory, Collection } from '../types';
import { isSoundEnabled, setSoundEnabled } from '../utils/audio';
import { Flower2, X, Download, FileText, Upload, Trash2, FolderX } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  memories: Memory[];
  collections?: Collection[];
  onResetDefaults: () => void;
  onImportData: (data: Memory[]) => void;
  onEmptyJar: () => void;
  onDeleteAllCollections: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  memories,
  collections = [],
  onResetDefaults,
  onImportData,
  onEmptyJar,
  onDeleteAllCollections,
}) => {
  const [sound, setSound] = useState(isSoundEnabled());

  if (!isOpen) return null;

  const handleToggleSound = (enabled: boolean) => {
    setSound(enabled);
    setSoundEnabled(enabled);
  };

  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(memories, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `little-moments-sanctuary-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportText = () => {
    const textContent = memories
      .map(
        (m, idx) =>
          `★ STAR #${m.starNumber} (${m.formattedDate})\n` +
          `Title: ${m.title}\n` +
          `Mood: ${m.mood.toUpperCase()}${m.location ? ` | Location: ${m.location}` : ''}\n\n` +
          `"${m.body}"\n\n` +
          `----------------------------------------\n`
      )
      .join('\n');

    const dataStr = 'data:text/plain;charset=utf-8,' + encodeURIComponent(textContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `little-moments-journal-${new Date().toISOString().split('T')[0]}.txt`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed)) {
            onImportData(parsed);
            alert(`Successfully restored ${parsed.length} folded memories into your jar!`);
            onClose();
          } else {
            alert('Invalid backup file format.');
          }
        } catch {
          alert('Could not parse the backup file.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#241910]/40 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#ffffff] rounded-2xl shadow-2xl p-6 sm:p-8 border border-[#ebd6c7] flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ebd6c7]/60 pb-3">
          <div className="flex items-center gap-2">
            <Flower2 className="w-6 h-6 text-[#715c1c]" />
            <h2 className="font-serif text-[22px] font-semibold text-[#241910]">
              Sanctuary & Keepsake Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#fae4d5] hover:bg-[#f4dfcf] flex items-center justify-center text-[#444841]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Audio preferences */}
        <div className="flex items-center justify-between bg-[#fff8f5] p-3.5 rounded-xl border border-[#ebd6c7]">
          <div>
            <div className="text-[14px] font-semibold text-[#241910]">
              Gentle Audio & Chimes
            </div>
            <div className="text-[12px] text-[#444841]">
              Acoustic celesta chimes, glass jar clinks, and paper rustles.
            </div>
          </div>
          <input
            type="checkbox"
            checked={sound}
            onChange={(e) => handleToggleSound(e.target.value === 'on' ? !sound : false)}
            className="w-5 h-5 accent-[#55624f] cursor-pointer"
          />
        </div>

        {/* Export / Backup options */}
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-semibold text-[#444841] uppercase tracking-wider">
            Export Your Memories
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleExportJson}
              className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#fff1e8] hover:bg-[#fae4d5] text-[#241910] text-[13px] font-semibold border border-[#ebd6c7] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export as JSON</span>
            </button>
            <button
              onClick={handleExportText}
              className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#fff1e8] hover:bg-[#fae4d5] text-[#241910] text-[13px] font-semibold border border-[#ebd6c7] transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Export as Text</span>
            </button>
          </div>
        </div>

        {/* Restore / Import */}
        <div>
          <label className="text-[12px] font-semibold text-[#444841] uppercase tracking-wider block mb-1">
            Restore Backup
          </label>
          <label className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-dashed border-[#cab067] bg-[#fff8f5] hover:bg-[#ffeadb] text-[#715c1c] text-[13px] font-semibold cursor-pointer transition-colors">
            <Upload className="w-4 h-4" />
            <span>Upload Backup JSON File</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>
        </div>

        {/* Sanctuary & Jar Management */}
        <div className="flex flex-col gap-2 pt-2 border-t border-[#ebd6c7]/60">
          <label className="text-[12px] font-semibold text-[#795153] uppercase tracking-wider">
            Sanctuary & Jar Management
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={() => {
                if (
                  window.confirm(
                    'Are you sure you want to empty the jar?\n\nAll saved memories and folded stars will be permanently deleted. Your scrapbook collections will be preserved.'
                  )
                ) {
                  onEmptyJar();
                  alert('Your jar has been emptied. Ready for new gentle moments.');
                  onClose();
                }
              }}
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#fff1e8] hover:bg-[#fdc7c9]/50 text-[#795153] text-[13px] font-semibold border border-[#ebd6c7] transition-colors"
            >
              <Trash2 className="w-4 h-4 text-[#795153]" />
              <span>Empty the Jar</span>
            </button>

            <button
              onClick={() => {
                if (
                  window.confirm(
                    'Are you sure you want to delete all collections?\n\nAll of your saved memories will be preserved as uncategorized.'
                  )
                ) {
                  onDeleteAllCollections();
                  alert('All collections deleted. All memories preserved.');
                  onClose();
                }
              }}
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#fff1e8] hover:bg-[#fdc7c9]/50 text-[#795153] text-[13px] font-semibold border border-[#ebd6c7] transition-colors"
            >
              <FolderX className="w-4 h-4 text-[#795153]" />
              <span>Delete All Collections</span>
            </button>
          </div>
        </div>

        {/* Reset */}
        <div className="pt-2 border-t border-[#ebd6c7]/60 flex items-center justify-between">
          <button
            onClick={() => {
              if (
                window.confirm(
                  'Reset all memories to the starter sample blessings (1 per collection)?'
                )
              ) {
                onResetDefaults();
                alert('Restored starter memories.');
                onClose();
              }
            }}
            className="text-[12px] text-[#7d5356] hover:underline"
          >
            Reset to starter stars (1 per collection)
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#55624f] text-[#ffffff] text-[13px] font-semibold hover:bg-[#3e4a38]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

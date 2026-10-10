import React, { useState, useEffect } from 'react';
import {
  Memory,
  Collection,
  JarPersonalization,
  JarAtmosphere,
  AccentPaletteId,
} from '../types';
import { ACCENT_PALETTES } from '../data/personalization';
import { isSoundEnabled, setSoundEnabled } from '../utils/audio';
import {
  Flower2,
  X,
  Download,
  FileText,
  Upload,
  Trash2,
  FolderX,
  Sparkles,
  Sun,
  Sunset,
  Moon,
  RotateCcw,
  Check,
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  memories: Memory[];
  collections?: Collection[];
  personalization: JarPersonalization;
  onUpdatePersonalization: (personalization: JarPersonalization) => void;
  onResetPersonalization: () => void;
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
  personalization,
  onUpdatePersonalization,
  onResetPersonalization,
  onResetDefaults,
  onImportData,
  onEmptyJar,
  onDeleteAllCollections,
}) => {
  const [sound, setSound] = useState(isSoundEnabled());
  const [jarNameInput, setJarNameInput] = useState(personalization.jarName);

  // Keep local input in sync with personalization
  useEffect(() => {
    setJarNameInput(personalization.jarName);
  }, [personalization.jarName]);

  if (!isOpen) return null;

  const handleToggleSound = (enabled: boolean) => {
    setSound(enabled);
    setSoundEnabled(enabled);
  };

  const handleJarNameChange = (val: string) => {
    setJarNameInput(val);
    const trimmed = val.trim();
    // Update live so user sees immediate results on jar
    onUpdatePersonalization({
      ...personalization,
      jarName: trimmed || 'My Little Moments',
    });
  };

  const handleJarNameBlur = () => {
    if (!jarNameInput.trim()) {
      setJarNameInput('My Little Moments');
      onUpdatePersonalization({
        ...personalization,
        jarName: 'My Little Moments',
      });
    }
  };

  const handleSelectAtmosphere = (mode: JarAtmosphere) => {
    onUpdatePersonalization({
      ...personalization,
      atmosphere: mode,
    });
  };

  const handleSelectPalette = (paletteId: AccentPaletteId) => {
    onUpdatePersonalization({
      ...personalization,
      palette: paletteId,
    });
  };

  const handleResetPersonalization = () => {
    if (
      window.confirm(
        'Reset jar personalization back to defaults?\n\nThis will restore the default jar name ("My Little Moments"), Daylight lighting, and Warm Cream palette.\n\nYour saved memories, collections, and favorites will remain untouched.'
      )
    ) {
      onResetPersonalization();
      setJarNameInput('My Little Moments');
    }
  };

  const handleExportJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(memories, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `little-moments-sanctuary-${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportText = () => {
    const textContent = memories
      .map(
        (m) =>
          `★ STAR #${m.starNumber} (${m.formattedDate})\n` +
          `Title: ${m.title}\n` +
          `Mood: ${m.mood.toUpperCase()}${
            m.location ? ` | Location: ${m.location}` : ''
          }\n\n` +
          `"${m.body}"\n\n` +
          `----------------------------------------\n`
      )
      .join('\n');

    const dataStr =
      'data:text/plain;charset=utf-8,' + encodeURIComponent(textContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `little-moments-journal-${new Date().toISOString().split('T')[0]}.txt`
    );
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
            alert(
              `Successfully restored ${parsed.length} folded memories into your jar!`
            );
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

  const atmosphereOptions = [
    {
      id: 'daylight' as JarAtmosphere,
      label: 'Daylight',
      desc: 'Soft, bright, warm natural light',
      icon: Sun,
    },
    {
      id: 'sunset' as JarAtmosphere,
      label: 'Golden Sunset',
      desc: 'Gentle golden glow with amber tones',
      icon: Sunset,
    },
    {
      id: 'midnight' as JarAtmosphere,
      label: 'Midnight Glow',
      desc: 'Calm, darker atmosphere with night light',
      icon: Moon,
    },
  ];

  const paletteKeys: AccentPaletteId[] = [
    'warm-cream',
    'sage-green',
    'dusty-rose',
    'lavender',
    'butter-yellow',
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#241910]/40 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-[#ffffff] rounded-2xl shadow-2xl p-5 sm:p-7 border border-[#ebd6c7] flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ebd6c7]/60 pb-3">
          <div className="flex items-center gap-2">
            <Flower2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#715c1c]" />
            <h2 className="font-serif text-[20px] sm:text-[22px] font-semibold text-[#241910]">
              Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#fae4d5] hover:bg-[#f4dfcf] flex items-center justify-center text-[#444841] transition-colors"
            title="Close Settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. PERSONALIZE YOUR JAR SECTION */}
        <div className="flex flex-col gap-4 p-4 rounded-2xl bg-[#fff8f5] border border-[#ebd6c7]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#715c1c]" />
              <span className="text-[13px] font-semibold text-[#241910] uppercase tracking-wider">
                Personalize Your Jar
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetPersonalization}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7d5356] hover:text-[#241910] hover:underline transition-colors"
              title="Reset name, lighting, and palette to defaults"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Personalization</span>
            </button>
          </div>

          {/* A. Custom Jar Name */}
          <div>
            <label
              htmlFor="custom-jar-name-input"
              className="block text-[12px] font-semibold text-[#444841] mb-1"
            >
              Jar Name
            </label>
            <div className="flex items-center gap-2">
              <input
                id="custom-jar-name-input"
                type="text"
                maxLength={45}
                value={jarNameInput}
                onChange={(e) => handleJarNameChange(e.target.value)}
                onBlur={handleJarNameBlur}
                placeholder="My Little Moments"
                className="flex-1 px-3 py-2 rounded-xl text-[13px] bg-white border border-[#ebd6c7] text-[#241910] placeholder:text-[#444841]/50 focus:outline-none focus:ring-2 focus:ring-[#cab067]"
              />
              {jarNameInput !== 'My Little Moments' && (
                <button
                  type="button"
                  onClick={() => {
                    setJarNameInput('My Little Moments');
                    onUpdatePersonalization({
                      ...personalization,
                      jarName: 'My Little Moments',
                    });
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-[#ebd6c7] text-[11px] font-semibold text-[#715c1c] hover:bg-[#ffeadb] transition-colors"
                  title="Restore default jar name"
                >
                  Default
                </button>
              )}
            </div>
            <p className="text-[11px] text-[#444841] mt-1 italic">
              Displayed on the jar label and home screen. Default: My Little Moments
            </p>
          </div>

          {/* B. Jar Lighting & Atmosphere */}
          <div>
            <label className="block text-[12px] font-semibold text-[#444841] mb-1.5">
              Jar Lighting & Atmosphere
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {atmosphereOptions.map((opt) => {
                const isSelected = personalization.atmosphere === opt.id;
                const IconComponent = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectAtmosphere(opt.id)}
                    className={`flex flex-col items-start p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-white border-[#715c1c] shadow-sm ring-2 ring-[#cab067]'
                        : 'bg-white/80 border-[#ebd6c7] hover:bg-white hover:border-[#cab067]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <div className="flex items-center gap-1.5">
                        <IconComponent
                          className={`w-3.5 h-3.5 ${
                            isSelected ? 'text-[#715c1c]' : 'text-[#444841]'
                          }`}
                        />
                        <span
                          className={`text-[12px] font-semibold ${
                            isSelected ? 'text-[#241910]' : 'text-[#444841]'
                          }`}
                        >
                          {opt.label}
                        </span>
                      </div>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#715c1c]" />
                      )}
                    </div>
                    <span className="text-[10px] text-[#444841] leading-tight">
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* C. Preferred Accent Color Palette */}
          <div>
            <label className="block text-[12px] font-semibold text-[#444841] mb-1.5">
              Preferred Color Palette
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {paletteKeys.map((key) => {
                const pal = ACCENT_PALETTES[key];
                const isSelected = personalization.palette === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectPalette(key)}
                    className={`flex flex-col items-center p-2 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'bg-white border-[#715c1c] shadow-sm ring-2 ring-[#cab067]'
                        : 'bg-white/80 border-[#ebd6c7] hover:bg-white hover:border-[#cab067]/60'
                    }`}
                  >
                    {/* Visual Color Swatch */}
                    <div
                      className="w-7 h-7 rounded-full border border-black/10 shadow-xs flex items-center justify-center mb-1.5 relative overflow-hidden shrink-0"
                      style={{ backgroundColor: pal.primarySwatch }}
                    >
                      <div
                        className="w-3.5 h-7 absolute right-0 top-0 bottom-0 opacity-80"
                        style={{ backgroundColor: pal.secondarySwatch }}
                      />
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#241910] relative z-10 drop-shadow-xs" />
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-[#241910] leading-tight">
                      {pal.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Audio preferences */}
        <div className="flex items-center justify-between bg-[#fff8f5] p-3.5 rounded-xl border border-[#ebd6c7]">
          <div>
            <div className="text-[13px] font-semibold text-[#241910]">
              Gentle Audio & Chimes
            </div>
            <div className="text-[11px] text-[#444841]">
              Acoustic celesta chimes, glass jar clinks, and paper rustles.
            </div>
          </div>
          <input
            type="checkbox"
            checked={sound}
            onChange={(e) => handleToggleSound(e.target.checked)}
            className="w-5 h-5 accent-[#55624f] cursor-pointer"
          />
        </div>

        {/* 3. Export / Backup options */}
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

        {/* 4. Restore / Import */}
        <div>
          <label className="text-[12px] font-semibold text-[#444841] uppercase tracking-wider block mb-1">
            Restore Backup
          </label>
          <label className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-dashed border-[#cab067] bg-[#fff8f5] hover:bg-[#ffeadb] text-[#715c1c] text-[13px] font-semibold cursor-pointer transition-colors">
            <Upload className="w-4 h-4" />
            <span>Upload Backup JSON File</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>
        </div>

        {/* 5. Jar & Collection Management */}
        <div className="flex flex-col gap-2 pt-2 border-t border-[#ebd6c7]/60">
          <label className="text-[12px] font-semibold text-[#795153] uppercase tracking-wider">
            Jar & Collection Management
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
                  alert(
                    'Your jar has been emptied. Ready for new gentle moments.'
                  );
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

        {/* 6. Footer Reset / Done */}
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
            className="px-5 py-2 rounded-full bg-[#55624f] text-[#ffffff] text-[13px] font-semibold hover:bg-[#3e4a38] transition-colors shadow-xs"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

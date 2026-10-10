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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl shadow-2xl p-5 sm:p-7 border flex flex-col gap-5 transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-bg-card)',
          borderColor: 'var(--theme-border-subtle)',
          color: 'var(--theme-text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b pb-3"
          style={{ borderColor: 'var(--theme-border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <Flower2 className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: 'var(--theme-accent-warm)' }} />
            <h2
              className="font-serif text-[20px] sm:text-[22px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-colors border"
            style={{
              backgroundColor: 'var(--theme-bg-secondary)',
              borderColor: 'var(--theme-border-subtle)',
              color: 'var(--theme-text-secondary)',
            }}
            title="Close Settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. PERSONALIZE YOUR JAR SECTION */}
        <div
          className="flex flex-col gap-4 p-4 rounded-2xl border transition-colors duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-secondary)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--theme-accent-warm)' }} />
              <span
                className="text-[13px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                Personalize Your Jar
              </span>
            </div>
            <button
              type="button"
              onClick={handleResetPersonalization}
              className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline transition-colors"
              style={{ color: 'var(--theme-text-muted)' }}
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
              className="block text-[12px] font-semibold mb-1"
              style={{ color: 'var(--theme-text-secondary)' }}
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
                className="flex-1 px-3 py-2 rounded-xl text-[13px] border focus:outline-none transition-colors"
                style={{
                  backgroundColor: 'var(--theme-bg-input)',
                  borderColor: 'var(--theme-border-input)',
                  color: 'var(--theme-text-primary)',
                }}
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
                  className="px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors"
                  style={{
                    backgroundColor: 'var(--theme-bg-card)',
                    borderColor: 'var(--theme-border-subtle)',
                    color: 'var(--theme-text-primary)',
                  }}
                  title="Restore default jar name"
                >
                  Default
                </button>
              )}
            </div>
            <p
              className="text-[11px] mt-1 italic"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Displayed on the jar label and home screen. Default: My Little Moments
            </p>
          </div>

          {/* B. Jar Lighting & Atmosphere */}
          <div>
            <label
              className="block text-[12px] font-semibold mb-1.5"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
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
                    className="flex flex-col items-start p-2.5 rounded-xl border text-left transition-all"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--theme-bg-card)'
                        : 'var(--theme-bg-card-elevated)',
                      borderColor: isSelected
                        ? 'var(--theme-primary-bg)'
                        : 'var(--theme-border-subtle)',
                      boxShadow: isSelected ? '0 0 0 2px var(--theme-focus-ring)' : 'none',
                    }}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <div className="flex items-center gap-1.5">
                        <IconComponent
                          className="w-3.5 h-3.5"
                          style={{
                            color: isSelected
                              ? 'var(--theme-accent-warm)'
                              : 'var(--theme-text-secondary)',
                          }}
                        />
                        <span
                          className="text-[12px] font-semibold"
                          style={{
                            color: isSelected
                              ? 'var(--theme-text-primary)'
                              : 'var(--theme-text-secondary)',
                          }}
                        >
                          {opt.label}
                        </span>
                      </div>
                      {isSelected && (
                        <Check
                          className="w-3.5 h-3.5"
                          style={{ color: 'var(--theme-accent-warm)' }}
                        />
                      )}
                    </div>
                    <span
                      className="text-[10px] leading-tight"
                      style={{ color: 'var(--theme-text-secondary)' }}
                    >
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* C. Preferred Accent Color Palette */}
          <div>
            <label
              className="block text-[12px] font-semibold mb-1.5"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Preferred Color Palette (Whole Sanctuary)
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
                    className="flex flex-col items-center p-2 rounded-xl border text-center transition-all"
                    style={{
                      backgroundColor: isSelected
                        ? 'var(--theme-bg-card)'
                        : 'var(--theme-bg-card-elevated)',
                      borderColor: isSelected
                        ? 'var(--theme-primary-bg)'
                        : 'var(--theme-border-subtle)',
                      boxShadow: isSelected ? '0 0 0 2px var(--theme-focus-ring)' : 'none',
                    }}
                  >
                    {/* Visual Color Swatch */}
                    <div
                      className="w-7 h-7 rounded-full border border-black/15 shadow-xs flex items-center justify-center mb-1.5 relative overflow-hidden shrink-0"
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
                    <span
                      className="text-[11px] font-semibold leading-tight"
                      style={{
                        color: isSelected
                          ? 'var(--theme-text-primary)'
                          : 'var(--theme-text-secondary)',
                      }}
                    >
                      {pal.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2. Audio preferences */}
        <div
          className="flex items-center justify-between p-3.5 rounded-xl border transition-colors"
          style={{
            backgroundColor: 'var(--theme-bg-secondary)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div>
            <div
              className="text-[13px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Gentle Audio & Chimes
            </div>
            <div
              className="text-[11px]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Acoustic celesta chimes, glass jar clinks, and paper rustles.
            </div>
          </div>
          <input
            type="checkbox"
            checked={sound}
            onChange={(e) => handleToggleSound(e.target.checked)}
            className="w-5 h-5 cursor-pointer"
            style={{ accentColor: 'var(--theme-primary-bg)' }}
          />
        </div>

        {/* 3. Export / Backup options */}
        <div className="flex flex-col gap-2">
          <label
            className="text-[12px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Export Your Memories
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleExportJson}
              className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-[13px] font-semibold border transition-colors"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-primary)',
              }}
            >
              <Download className="w-4 h-4" />
              <span>Export as JSON</span>
            </button>
            <button
              onClick={handleExportText}
              className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-[13px] font-semibold border transition-colors"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-primary)',
              }}
            >
              <FileText className="w-4 h-4" />
              <span>Export as Text</span>
            </button>
          </div>
        </div>

        {/* 4. Restore / Import */}
        <div>
          <label
            className="text-[12px] font-semibold uppercase tracking-wider block mb-1"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Restore Backup
          </label>
          <label
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed text-[13px] font-semibold cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--theme-bg-secondary)',
              borderColor: 'var(--theme-border-strong)',
              color: 'var(--theme-accent-warm)',
            }}
          >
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

        {/* 5. Jar & Memory Management */}
        <div
          className="flex flex-col gap-3 pt-3 border-t"
          style={{ borderColor: 'var(--theme-border-subtle)' }}
        >
          <div className="flex items-center justify-between">
            <label
              className="text-[12px] font-semibold uppercase tracking-wider flex items-center gap-1.5"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              <Trash2 className="w-3.5 h-3.5" style={{ color: 'var(--theme-text-muted)' }} />
              <span>Jar & Memory Management</span>
            </label>
            <span
              className="text-[11px] font-medium"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {memories.length} {memories.length === 1 ? 'star' : 'stars'} in jar
            </span>
          </div>

          {/* Empty the Jar Main Card */}
          <div
            className="p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
            style={{
              backgroundColor: 'var(--theme-bg-card-elevated)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span
                  className="text-[13px] font-semibold"
                  style={{ color: 'var(--theme-text-primary)' }}
                >
                  Empty the Jar
                </span>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-semibold border"
                  style={{
                    backgroundColor: 'var(--theme-accent-badge-bg)',
                    borderColor: 'var(--theme-accent-badge-border)',
                    color: 'var(--theme-accent-badge-text)',
                  }}
                >
                  {memories.length === 0 ? 'Empty' : `${memories.length} folded stars`}
                </span>
              </div>
              <p
                className="text-[12px] mt-0.5 leading-snug"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Permanently clears all folded stars from your jar so you can start fresh. Your custom collections will be preserved.
              </p>
            </div>

            <button
              type="button"
              disabled={memories.length === 0}
              onClick={() => {
                if (
                  window.confirm(
                    `Are you sure you want to empty the jar?\n\nAll ${memories.length} saved memories and folded stars will be permanently deleted. Your scrapbook collections will be preserved.`
                  )
                ) {
                  onEmptyJar();
                  alert(
                    'Your jar has been emptied. Ready for new gentle moments.'
                  );
                  onClose();
                }
              }}
              className="shrink-0 flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-[12px] font-semibold border transition-all"
              style={{
                backgroundColor:
                  memories.length === 0
                    ? 'var(--theme-bg-secondary)'
                    : 'var(--theme-primary-container)',
                color:
                  memories.length === 0
                    ? 'var(--theme-text-muted)'
                    : 'var(--theme-primary-container-text)',
                borderColor: 'var(--theme-border-subtle)',
                opacity: memories.length === 0 ? 0.6 : 1,
                cursor: memories.length === 0 ? 'not-allowed' : 'pointer',
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{memories.length === 0 ? 'Jar Is Empty' : 'Empty the Jar'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-[12px] font-semibold border transition-colors"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-primary)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" style={{ color: 'var(--theme-accent-warm)' }} />
              <span>Restore Starter Stars</span>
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
              className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-[12px] font-semibold border transition-colors"
              style={{
                backgroundColor: 'var(--theme-bg-secondary)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-text-muted)',
              }}
            >
              <FolderX className="w-3.5 h-3.5" />
              <span>Delete All Collections</span>
            </button>
          </div>
        </div>

        {/* 6. Footer Reset / Done */}
        <div
          className="pt-2 border-t flex items-center justify-between"
          style={{ borderColor: 'var(--theme-border-subtle)' }}
        >
          <span
            className="text-[11px]"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Little Moments • Offline-first sanctuary
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full text-[13px] font-semibold transition-colors shadow-xs"
            style={{
              backgroundColor: 'var(--theme-primary-bg)',
              color: 'var(--theme-primary-text)',
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

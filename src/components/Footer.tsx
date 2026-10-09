import React from 'react';

interface FooterProps {
  onOpenSettings: () => void;
  onExport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSettings, onExport }) => {
  return (
    <footer className="w-full bg-[#fff1e8]/80 py-6 mt-10 border-t border-[#ebd6c7]/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 text-[#444841] text-[12px] font-medium">
          <span className="material-symbols-outlined text-[16px] text-[#715c1c]">
            auto_awesome
          </span>
          <span>Preserving tender days, gentle memories & folded blessings</span>
        </div>

        <div className="flex items-center gap-6 text-[12px] font-semibold text-[#444841]">
          <button
            onClick={onExport}
            className="hover:text-[#241910] transition-colors focus:outline-none"
          >
            Export Memories
          </button>
          <button
            onClick={onOpenSettings}
            className="hover:text-[#241910] transition-colors focus:outline-none"
          >
            Privacy & Sanctuary
          </button>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenSettings: () => void;
  onExport: () => void;
  onOpenAbout?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSettings, onExport, onOpenAbout }) => {
  return (
    <footer className="w-full bg-[#fff1e8]/80 py-6 mt-10 border-t border-[#ebd6c7]/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-[#444841] text-[12px] font-medium">
            <Sparkles className="w-4 h-4 text-[#715c1c]" />
            <span>Preserving tender days, gentle memories & folded blessings</span>
          </div>

          <div className="flex items-center gap-6 text-[12px] font-semibold text-[#444841]">
            {onOpenAbout && (
              <button
                onClick={onOpenAbout}
                className="hover:text-[#241910] transition-colors focus:outline-none"
              >
                About
              </button>
            )}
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
              Settings
            </button>
          </div>
        </div>

        {/* Subtle, centered author signature */}
        <div className="pt-3 border-t border-[#ebd6c7]/40 text-center text-[12px] text-[#795153]">
          <span>Made with ♡ by </span>
          <a
            href="https://github.com/nrxv0"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#55624f] hover:text-[#241910] hover:underline transition-colors"
          >
            nrxv0
          </a>
        </div>
      </div>
    </footer>
  );
};

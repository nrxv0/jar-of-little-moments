import React from 'react';
import { Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenSettings: () => void;
  onExport: () => void;
  onOpenAbout?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSettings, onExport, onOpenAbout }) => {
  return (
    <footer
      className="w-full py-6 mt-10 border-t transition-colors duration-300"
      style={{
        backgroundColor: 'var(--theme-bg-secondary)',
        borderColor: 'var(--theme-border-subtle)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div
            className="flex items-center gap-1.5 text-[12px] font-medium transition-colors"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            <Sparkles className="w-4 h-4" style={{ color: 'var(--theme-accent-warm)' }} />
            <span>Preserving tender days, gentle memories & folded blessings</span>
          </div>

          <div
            className="flex items-center gap-6 text-[12px] font-semibold transition-colors"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            {onOpenAbout && (
              <button
                onClick={onOpenAbout}
                className="hover:opacity-80 transition-opacity focus:outline-none"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                About
              </button>
            )}
            <button
              onClick={onExport}
              className="hover:opacity-80 transition-opacity focus:outline-none"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Export Memories
            </button>
            <button
              onClick={onOpenSettings}
              className="hover:opacity-80 transition-opacity focus:outline-none"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Settings
            </button>
          </div>
        </div>

        {/* Subtle, centered author signature */}
        <div
          className="pt-3 border-t text-center text-[12px] transition-colors"
          style={{
            borderColor: 'var(--theme-border-subtle)',
            color: 'var(--theme-text-muted)',
          }}
        >
          <span>Made with ♡ by </span>
          <a
            href="https://github.com/nrxv0"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:underline transition-colors"
            style={{ color: 'var(--theme-accent-warm)' }}
          >
            nrxv0
          </a>
        </div>
      </div>
    </footer>
  );
};

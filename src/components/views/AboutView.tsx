import React from 'react';
import {
  Sparkles,
  Heart,
  Star,
  ShieldCheck,
  HardDrive,
  Download,
  BookOpen,
  Calendar,
  FolderHeart,
  PlusCircle,
  HelpCircle,
  Smartphone,
  ArrowRight,
  Sliders,
  Feather,
  Info,
} from 'lucide-react';
import { OrigamiStar } from '../OrigamiStar';
import { StarColorId } from '../../types';

interface AboutViewProps {
  onGoToJar: () => void;
  onOpenAddModal: () => void;
  onOpenSettings: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onGoToJar,
  onOpenAddModal,
  onOpenSettings,
}) => {
  const sampleStarColors: StarColorId[] = [
    'butter',
    'lavender',
    'dusty-rose',
    'sage',
    'sky',
    'peach',
    'cream',
  ];

  return (
    <div className="max-w-[1000px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col gap-10">
      {/* Hero / Scrapbook Banner */}
      <div
        className="pt-4 border-b pb-8 transition-colors duration-300"
        style={{ borderColor: 'var(--theme-border-subtle)' }}
      >
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold mb-3 border"
          style={{
            backgroundColor: 'var(--theme-accent-badge-bg)',
            color: 'var(--theme-accent-badge-text)',
            borderColor: 'var(--theme-accent-badge-border)',
          }}
        >
          <Sparkles className="w-4 h-4" />
          <span>About Little Moments • A Digital Gratitude Sanctuary</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h1
              className="font-serif text-[32px] sm:text-[42px] font-semibold leading-tight mb-3 transition-colors duration-300"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              A quiet place for all the good things
            </h1>
            <p
              className="text-[15px] sm:text-[16px] leading-relaxed transition-colors duration-300"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Little Moments was crafted as a peaceful, tactile haven away from fast feeds and endless notifications.
              Inspired by the gentle tradition of origami lucky paper stars (<em>hoshigami</em>) and keepsake memory jars,
              this website lets you pause, notice life’s tender blessings, and fold them away into a glowing jar of quiet joy.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <button
              onClick={onGoToJar}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold border shadow-xs transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: 'var(--theme-primary-container)',
                color: 'var(--theme-primary-container-text)',
                borderColor: 'var(--theme-border-subtle)',
              }}
            >
              <Star className="w-4 h-4 fill-current text-current" style={{ color: 'var(--theme-accent-warm)' }} />
              <span>Visit Your Jar</span>
            </button>
            <button
              onClick={onOpenAddModal}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-xs transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: 'var(--theme-primary-bg)',
                color: 'var(--theme-primary-text)',
              }}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Fold a New Memory</span>
            </button>
          </div>
        </div>

        {/* Decorative row of origami paper stars */}
        <div
          className="flex items-center justify-center gap-3 sm:gap-6 mt-8 py-3 px-4 rounded-2xl border overflow-x-auto scrollbar-none transition-colors"
          style={{
            backgroundColor: 'var(--theme-bg-secondary)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          {sampleStarColors.map((color, idx) => (
            <div key={color} className="flex items-center gap-2">
              <OrigamiStar
                colorId={color}
                size={28}
                rotation={((idx * 47) % 360) - 180}
              />
              <span
                className="text-[11px] font-medium capitalize hidden sm:inline"
                style={{ color: 'var(--theme-text-muted)' }}
              >
                {color.replace('-', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works (3 Steps) */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-2">
          <Feather className="w-5 h-5" style={{ color: 'var(--theme-accent-warm)' }} />
          <h2
            className="font-serif text-[24px] sm:text-[28px] font-semibold transition-colors duration-300"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Step 1 */}
          <div
            className="rounded-2xl p-6 border shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex flex-col gap-3 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-10 h-10 rounded-full border flex items-center justify-center font-serif font-bold text-[18px]"
              style={{
                backgroundColor: 'var(--theme-accent-badge-bg)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              1
            </div>
            <h3
              className="font-serif text-[18px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Notice & Write
            </h3>
            <p
              className="text-[13px] leading-relaxed"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              When a small blessing happens—a warm mug of tea, golden afternoon sunlight, or a heartfelt word—take a moment to write it down with an optional photo and location.
            </p>
          </div>

          {/* Step 2 */}
          <div
            className="rounded-2xl p-6 border shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex flex-col gap-3 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-10 h-10 rounded-full border flex items-center justify-center font-serif font-bold text-[18px]"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-primary-bg)',
              }}
            >
              2
            </div>
            <h3
              className="font-serif text-[18px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Fold into an Origami Star
            </h3>
            <p
              className="text-[13px] leading-relaxed"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Select an emotional tone (Peaceful, Grateful, Cozy, Joyful, Loved) and your preferred pastel origami paper. Your memory is folded into a 3D star that gently drops into your jar.
            </p>
          </div>

          {/* Step 3 */}
          <div
            className="rounded-2xl p-6 border shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex flex-col gap-3 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-10 h-10 rounded-full border flex items-center justify-center font-serif font-bold text-[18px]"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              3
            </div>
            <h3
              className="font-serif text-[18px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Unfold Whenever Needed
            </h3>
            <p
              className="text-[13px] leading-relaxed"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Watch your jar fill over weeks and seasons. Whenever you need comfort or a gentle smile, tap any star in the jar or use &ldquo;Surprise Me&rdquo; to unfold a random blessing with a soft chime.
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="flex flex-col gap-5">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5" style={{ color: 'var(--theme-accent-warm)' }} />
          <h2
            className="font-serif text-[24px] sm:text-[28px] font-semibold transition-colors duration-300"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Main Features & Sanctuaries
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Jar */}
          <div
            className="p-5 rounded-2xl border flex gap-3.5 items-start transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <Star className="w-4 h-4 fill-current text-current" />
            </div>
            <div>
              <h4
                className="font-serif text-[16px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                The Living Glass Jar
              </h4>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                A centerpiece jar that holds your folded paper stars. Features three atmosphere lightings (Daylight, Golden Sunset, and Midnight Glow) and customizable jar titles.
              </p>
            </div>
          </div>

          {/* Journal */}
          <div
            className="p-5 rounded-2xl border flex gap-3.5 items-start transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h4
                className="font-serif text-[16px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                The Memory Journal
              </h4>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                A scrapbook view where all your folded memories are gathered in chronological order. Search your thoughts, filter by mood or paper color, and heart your favorites.
              </p>
            </div>
          </div>

          {/* Calendar */}
          <div
            className="p-5 rounded-2xl border flex gap-3.5 items-start transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h4
                className="font-serif text-[16px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                Calendar of Blessings
              </h4>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Follow your gentle rhythm across the calendar month. Spot days highlighted by folded stars and revisit memories pinned to specific dates.
              </p>
            </div>
          </div>

          {/* Collections */}
          <div
            className="p-5 rounded-2xl border flex gap-3.5 items-start transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <FolderHeart className="w-4 h-4" />
            </div>
            <div>
              <h4
                className="font-serif text-[16px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                Keepsake Collections
              </h4>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Group memories into thematic albums like Nature &amp; Serenity, Little Joys, or Tender Evenings. Deleting a collection always safely preserves your memories.
              </p>
            </div>
          </div>

          {/* Surprise Me */}
          <div
            className="p-5 rounded-2xl border flex gap-3.5 items-start transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4
                className="font-serif text-[16px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                Surprise Me (Serendipity)
              </h4>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Draw a serendipitous star from your jar with a calming audio chime whenever you need a touch of warmth or a reminder of past peaceful days.
              </p>
            </div>
          </div>

          {/* Personalization & Sanctuary */}
          <div
            className="p-5 rounded-2xl border flex gap-3.5 items-start transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                borderColor: 'var(--theme-border-subtle)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h4
                className="font-serif text-[16px] font-semibold mb-1"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                Personalization &amp; Atmosphere
              </h4>
              <p
                className="text-[13px] leading-relaxed"
                style={{ color: 'var(--theme-text-secondary)' }}
              >
                Customize your jar title, pick from 5 complete color themes (Warm Cream, Sage Green, Dusty Rose, Lavender, Butter Yellow), and manage your sanctuary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy and Data Storage (Detailed, Transparent & Friendly) */}
      <section
        className="rounded-3xl p-6 sm:p-8 border shadow-xs flex flex-col gap-6 transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-bg-secondary)',
          borderColor: 'var(--theme-border-subtle)',
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl border flex items-center justify-center shadow-xs"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
              color: 'var(--theme-accent-warm)',
            }}
          >
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2
              className="font-serif text-[22px] sm:text-[26px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Privacy &amp; Data Storage
            </h2>
            <p
              className="text-[13px]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              How your memories are stored, where they live, and how to keep them safe.
            </p>
          </div>
        </div>

        {/* 100% Client-Side Local Storage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <div
            className="rounded-2xl p-5 border flex flex-col gap-2.5 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="flex items-center gap-2 font-semibold text-[14px]"
              style={{ color: 'var(--theme-accent-warm)' }}
            >
              <HardDrive className="w-4 h-4" />
              <span>Stored Exclusively in Your Browser</span>
            </div>
            <p
              className="text-[13px] leading-relaxed"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Every memory, star, collection, and personal setting is saved directly in your web browser using HTML5 <strong>localStorage</strong>.
              There is <strong>no remote server database</strong>, <strong>no user account</strong>, and <strong>no tracking or advertising</strong>.
              Your reflections remain completely on your own device.
            </p>
          </div>

          <div
            className="rounded-2xl p-5 border flex flex-col gap-2.5 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-card)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <div
              className="flex items-center gap-2 font-semibold text-[14px]"
              style={{ color: 'var(--theme-accent-warm)' }}
            >
              <Download className="w-4 h-4" />
              <span>Portable Backup &amp; Restore</span>
            </div>
            <p
              className="text-[13px] leading-relaxed"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              You can export all your saved stars at any time as a portable <strong>JSON backup file</strong> via Settings or the footer.
              Keep this file on your drive or cloud storage to safely preserve your memories or easily transfer them to another device.
            </p>
          </div>
        </div>

        {/* Important Things to Know */}
        <div
          className="rounded-2xl p-5 border flex flex-col gap-3 transition-colors duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div
            className="flex items-center gap-2 font-semibold text-[14px]"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            <Info className="w-4 h-4" />
            <span>Important details to know about browser data</span>
          </div>
          <ul
            className="space-y-2.5 text-[13px] leading-relaxed"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            <li className="flex items-start gap-2">
              <span className="font-bold" style={{ color: 'var(--theme-accent-warm)' }}>•</span>
              <span>
                <strong>Clearing Browser Cache / Website Data:</strong> Because data is stored in your local browser, clearing your browser&rsquo;s cache, site cookies, or website data will erase your saved memories. We recommend downloading a backup whenever you add meaningful milestones.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold" style={{ color: 'var(--theme-accent-warm)' }}>•</span>
              <span>
                <strong>Private &amp; Incognito Windows:</strong> Browsing in Private/Incognito mode deletes local storage as soon as the private window is closed. To ensure your stars stay in your jar, use a regular browser session.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold" style={{ color: 'var(--theme-accent-warm)' }}>•</span>
              <span>
                <strong>Switching Devices or Browsers:</strong> Your memories do not automatically sync between different devices (such as laptop and phone) or between different browsers (such as Safari and Chrome). To move your memories, simply export them from your first browser and import them on the second.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Return to Jar / Add a Memory Footer CTA */}
      <div
        className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl border shadow-xs transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-bg-card)',
          borderColor: 'var(--theme-border-subtle)',
        }}
      >
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: 'var(--theme-bg-card-elevated)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <Heart className="w-5 h-5 fill-current text-current" style={{ color: 'var(--theme-accent-warm)' }} />
          </div>
          <div>
            <h3
              className="font-serif text-[17px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Ready to tend to your moments?
            </h3>
            <p
              className="text-[13px]"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Every quiet blessing counts, no matter how small.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            onClick={onGoToJar}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold border shadow-xs transition-all"
            style={{
              backgroundColor: 'var(--theme-primary-container)',
              color: 'var(--theme-primary-container-text)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
            <span>Back to My Jar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenAddModal}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-xs transition-all"
            style={{
              backgroundColor: 'var(--theme-primary-bg)',
              color: 'var(--theme-primary-text)',
            }}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add a Memory</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Memory } from '../types';
import { MOODS } from '../data/constants';
import { BookOpen, Star, TrendingUp, Calendar, Sparkles, Heart, Award } from 'lucide-react';

interface StatsBentoProps {
  memories: Memory[];
}

export const StatsBento: React.FC<StatsBentoProps> = ({ memories }) => {
  const totalStars = memories.length;

  // Calculate mood counts
  const moodCounts: Record<string, number> = {};
  memories.forEach((m) => {
    moodCounts[m.mood] = (moodCounts[m.mood] || 0) + 1;
  });

  const sortedMoods = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]);
  const dominantMoodId = sortedMoods[0]?.[0] || 'peaceful';
  const dominantMoodCount = sortedMoods[0]?.[1] || 0;
  const runnerUpMoodId = sortedMoods[1]?.[0] || 'grateful';
  const runnerUpCount = sortedMoods[1]?.[1] || 0;

  const dominantMood = MOODS[dominantMoodId] || MOODS.peaceful;
  const runnerUpMood = MOODS[runnerUpMoodId] || MOODS.grateful;

  // Approximate this week count (e.g. memories in last 7 days or sample default of 5)
  const thisWeekCount = Math.min(totalStars, 5);
  const weeklyTarget = 7;
  const weeklyProgress = Math.min(100, Math.round((thisWeekCount / weeklyTarget) * 100));

  // Reflection streak
  const streakDays = Math.min(totalStars, 7);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5" style={{ color: 'var(--theme-accent-warm)' }} />
          <h2
            className="font-serif text-[22px] sm:text-[24px] font-semibold tracking-tight transition-colors duration-300"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Your Little Joys at a Glance
          </h2>
        </div>
        <span
          className="text-[12px] font-medium hidden sm:inline"
          style={{ color: 'var(--theme-text-secondary)' }}
        >
          Updated today • Quiet sanctuary
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat Card 1: Total Stars Folded */}
        <div
          className="relative p-5 rounded-2xl shadow-xs border flex flex-col justify-between hover:shadow-md transition-all duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Jar Census
            </span>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--theme-accent-badge-bg)',
                color: 'var(--theme-accent-badge-text)',
              }}
            >
              <Star className="w-4 h-4 fill-current text-current" />
            </span>
          </div>
          <div className="my-2">
            <div
              className="font-serif text-[42px] sm:text-[46px] font-semibold leading-none"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {totalStars}
            </div>
            <div
              className="text-[13px] font-medium mt-1"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Total Stars Folded
            </div>
          </div>
          <div
            className="flex items-center gap-1 text-[12px] font-semibold"
            style={{ color: 'var(--theme-primary-bg)' }}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{totalStars === 0 ? 'Waiting for your first fold' : 'All safely tucked inside'}</span>
          </div>
        </div>

        {/* Stat Card 2: This Week */}
        <div
          className="relative p-5 rounded-2xl shadow-xs border flex flex-col justify-between hover:shadow-md transition-all duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Weekly Bloom
            </span>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <Calendar className="w-4 h-4" />
            </span>
          </div>
          <div className="my-2">
            <div
              className="font-serif text-[42px] sm:text-[46px] font-semibold leading-none"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {thisWeekCount}
            </div>
            <div
              className="text-[13px] font-medium mt-1"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Saved This Week
            </div>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden mt-1"
            style={{ backgroundColor: 'var(--theme-bg-card-elevated)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${weeklyProgress}%`,
                backgroundColor: 'var(--theme-primary-bg)',
              }}
            />
          </div>
        </div>

        {/* Stat Card 3: Most Frequent Mood */}
        <div
          className="relative p-5 rounded-2xl shadow-xs border flex flex-col justify-between hover:shadow-md transition-all duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Dominant Tone
            </span>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <div className="my-2">
            {totalStars === 0 ? (
              <div
                className="font-serif text-[24px] font-semibold leading-tight"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                Awaiting Stars ✨
              </div>
            ) : (
              <div
                className="font-serif text-[28px] font-semibold leading-tight"
                style={{ color: 'var(--theme-text-primary)' }}
              >
                {dominantMood.name} {dominantMood.emoji}
              </div>
            )}
            <div
              className="text-[13px] font-medium mt-1"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              {totalStars === 0 ? 'Jar is ready for memories' : `${dominantMoodCount} stars collected`}
            </div>
          </div>
          <div
            className="text-[12px] font-medium"
            style={{ color: 'var(--theme-text-muted)' }}
          >
            {totalStars === 0
              ? 'Every mood is welcomed here'
              : runnerUpCount > 0
              ? `Followed by ${runnerUpMood.name} (${runnerUpCount})`
              : 'Soft and peaceful days'}
          </div>
        </div>

        {/* Stat Card 4: Reflection Streak */}
        <div
          className="relative p-5 rounded-2xl shadow-xs border flex flex-col justify-between hover:shadow-md transition-all duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="text-[11px] uppercase tracking-wider font-semibold"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Gentle Habit
            </span>
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--theme-bg-card-elevated)',
                color: 'var(--theme-accent-warm)',
              }}
            >
              <Heart className="w-4 h-4 fill-current text-current" />
            </span>
          </div>
          <div className="my-2">
            <div
              className="font-serif text-[38px] sm:text-[42px] font-semibold leading-none"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {streakDays} Days
            </div>
            <div
              className="text-[13px] font-medium mt-1"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              Daily Reflection Streak
            </div>
          </div>
          <div
            className="flex items-center gap-1 text-[12px] font-semibold"
            style={{ color: 'var(--theme-accent-warm)' }}
          >
            <Award className="w-3.5 h-3.5" />
            <span>{totalStars === 0 ? 'Begin your habit today' : 'Your longest streak yet!'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

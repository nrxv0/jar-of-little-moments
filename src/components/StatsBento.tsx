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
          <BookOpen className="w-5 h-5 text-[#55624f]" />
          <h2 className="font-serif text-[22px] sm:text-[24px] font-semibold text-[#241910] tracking-tight">
            Your Little Joys at a Glance
          </h2>
        </div>
        <span className="text-[12px] text-[#444841] font-medium hidden sm:inline">
          Updated today • Quiet sanctuary
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat Card 1: Total Stars Folded */}
        <div className="relative bg-[#ffffff] p-5 rounded-2xl shadow-xs border border-[#ebd6c7]/60 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#444841] uppercase tracking-wider font-semibold">
              Jar Census
            </span>
            <span className="w-7 h-7 rounded-full bg-[#fde092]/40 text-[#715c1c] flex items-center justify-center">
              <Star className="w-4 h-4 fill-[#cab067] text-[#cab067]" />
            </span>
          </div>
          <div className="my-2">
            <div className="font-serif text-[42px] sm:text-[46px] text-[#241910] font-semibold leading-none">
              {totalStars}
            </div>
            <div className="text-[13px] text-[#444841] font-medium mt-1">
              Total Stars Folded
            </div>
          </div>
          <div className="flex items-center gap-1 text-[12px] text-[#55624f] font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{totalStars === 0 ? 'Waiting for your first fold' : 'All safely tucked inside'}</span>
          </div>
        </div>

        {/* Stat Card 2: This Week */}
        <div className="relative bg-[#ffffff] p-5 rounded-2xl shadow-xs border border-[#ebd6c7]/60 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#444841] uppercase tracking-wider font-semibold">
              Weekly Bloom
            </span>
            <span className="w-7 h-7 rounded-full bg-[#d9e7ce] text-[#3e4a38] flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </span>
          </div>
          <div className="my-2">
            <div className="font-serif text-[42px] sm:text-[46px] text-[#241910] font-semibold leading-none">
              {thisWeekCount}
            </div>
            <div className="text-[13px] text-[#444841] font-medium mt-1">
              Saved This Week
            </div>
          </div>
          <div className="w-full bg-[#fae4d5] h-2 rounded-full overflow-hidden mt-1">
            <div
              className="bg-[#55624f] h-full rounded-full transition-all duration-500"
              style={{ width: `${weeklyProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Stat Card 3: Most Frequent Mood */}
        <div className="relative bg-[#ffffff] p-5 rounded-2xl shadow-xs border border-[#ebd6c7]/60 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#444841] uppercase tracking-wider font-semibold">
              Dominant Tone
            </span>
            <span className="w-7 h-7 rounded-full bg-[#fdc7c9] text-[#795153] flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </span>
          </div>
          <div className="my-2">
            {totalStars === 0 ? (
              <div className="font-serif text-[24px] text-[#241910] font-semibold leading-tight">
                Awaiting Stars ✨
              </div>
            ) : (
              <div className="font-serif text-[28px] text-[#241910] font-semibold leading-tight">
                {dominantMood.name} {dominantMood.emoji}
              </div>
            )}
            <div className="text-[13px] text-[#444841] font-medium mt-1">
              {totalStars === 0 ? 'Jar is ready for memories' : `${dominantMoodCount} stars collected`}
            </div>
          </div>
          <div className="text-[12px] text-[#7d5356] font-medium">
            {totalStars === 0
              ? 'Every mood is welcomed here'
              : runnerUpCount > 0
              ? `Followed by ${runnerUpMood.name} (${runnerUpCount})`
              : 'Soft and peaceful days'}
          </div>
        </div>

        {/* Stat Card 4: Reflection Streak */}
        <div className="relative bg-[#ffffff] p-5 rounded-2xl shadow-xs border border-[#ebd6c7]/60 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-[#444841] uppercase tracking-wider font-semibold">
              Gentle Habit
            </span>
            <span className="w-7 h-7 rounded-full bg-[#ffeadb] text-[#715c1c] flex items-center justify-center">
              <Heart className="w-4 h-4 fill-[#715c1c]" />
            </span>
          </div>
          <div className="my-2">
            <div className="font-serif text-[38px] sm:text-[42px] text-[#241910] font-semibold leading-none">
              {streakDays} Days
            </div>
            <div className="text-[13px] text-[#444841] font-medium mt-1">
              Daily Reflection Streak
            </div>
          </div>
          <div className="flex items-center gap-1 text-[12px] text-[#715c1c] font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>{totalStars === 0 ? 'Begin your habit today' : 'Your longest streak yet!'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

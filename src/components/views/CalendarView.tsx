import React, { useState } from 'react';
import { Memory } from '../../types';
import { OrigamiStar } from '../OrigamiStar';
import { MOODS } from '../../data/constants';
import { Calendar, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarViewProps {
  memories: Memory[];
  onSelectMemory: (memory: Memory) => void;
  onOpenAddModal: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  memories,
  onSelectMemory,
  onOpenAddModal,
}) => {
  // Calendar defaults to the visitor's current local date
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(() => today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(() => today.getMonth()); // 0-indexed
  const [selectedDay, setSelectedDay] = useState<number | null>(() => today.getDate());

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sun

  // Map memories by day in this month
  const memoriesByDay: Record<number, Memory[]> = {};
  memories.forEach((m) => {
    if (!m?.date) return;
    const parts = m.date.split('-');
    if (parts.length < 3) return;
    const y = parseInt(parts[0], 10);
    const mo = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    if (!isNaN(y) && !isNaN(mo) && !isNaN(d) && y === currentYear && mo === currentMonth) {
      if (!memoriesByDay[d]) memoriesByDay[d] = [];
      memoriesByDay[d].push(m);
    }
  });

  const selectedDayMemories = selectedDay ? memoriesByDay[selectedDay] || [] : [];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDay(null);
  };

  return (
    <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 pb-24 flex flex-col gap-8">
      {/* Header */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b pb-6 transition-colors"
        style={{ borderColor: 'var(--theme-border-subtle)' }}
      >
        <div>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold mb-2"
            style={{
              backgroundColor: 'var(--theme-accent-badge-bg)',
              color: 'var(--theme-accent-badge-text)',
            }}
          >
            <Calendar className="w-4 h-4" />
            <span>Gentle Days Chronicle</span>
          </div>
          <h1
            className="font-serif text-[32px] sm:text-[38px] font-semibold leading-tight transition-colors duration-300"
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Calendar of Blessings
          </h1>
          <p
            className="text-[14px] transition-colors duration-300"
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Look back at the rhythm of tender moments gathered throughout the season.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="self-start sm:self-center flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold shadow-xs"
          style={{
            backgroundColor: 'var(--theme-primary-bg)',
            color: 'var(--theme-primary-text)',
          }}
        >
          <Plus className="w-4 h-4" />
          <span>Fold Today's Star</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Grid (2 cols) */}
        <div
          className="lg:col-span-2 p-6 rounded-2xl border shadow-xs transition-colors duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          {/* Month selector */}
          <div className="flex items-center justify-between mb-6">
            <h2
              className="font-serif text-[24px] font-semibold"
              style={{ color: 'var(--theme-text-primary)' }}
            >
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrevMonth}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{
                  color: 'var(--theme-text-secondary)',
                  backgroundColor: 'var(--theme-bg-secondary)',
                }}
                title="Previous month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextMonth}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{
                  color: 'var(--theme-text-secondary)',
                  backgroundColor: 'var(--theme-bg-secondary)',
                }}
                title="Next month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Days of week header */}
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div
                key={d}
                className="text-[11px] font-semibold uppercase tracking-wider py-1"
                style={{ color: 'var(--theme-accent-warm)' }}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {/* Empty slots before first day */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="h-16 sm:h-20 rounded-xl opacity-30"
                style={{ backgroundColor: 'var(--theme-bg-secondary)' }}
              />
            ))}

            {/* Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const hasMemories = memoriesByDay[day] && memoriesByDay[day].length > 0;
              const isSelected = selectedDay === day;

              return (
                <button
                  key={`day-${day}`}
                  onClick={() => setSelectedDay(day)}
                  className="h-16 sm:h-20 p-1.5 rounded-xl flex flex-col justify-between items-start transition-all relative border text-left"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--theme-bg-card-elevated)'
                      : hasMemories
                      ? 'var(--theme-bg-card)'
                      : 'var(--theme-bg-secondary)',
                    borderColor: isSelected
                      ? 'var(--theme-border-strong)'
                      : 'var(--theme-border-subtle)',
                    boxShadow: isSelected ? '0 0 0 2px var(--theme-focus-ring)' : 'none',
                  }}
                >
                  <span
                    className="text-[12px] font-semibold px-1.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: isSelected ? 'var(--theme-primary-bg)' : 'transparent',
                      color: isSelected
                        ? 'var(--theme-primary-text)'
                        : hasMemories
                        ? 'var(--theme-text-primary)'
                        : 'var(--theme-text-secondary)',
                    }}
                  >
                    {day}
                  </span>

                  {hasMemories && (
                    <div className="w-full flex items-center justify-center gap-0.5">
                      <OrigamiStar
                        colorId={memoriesByDay[day][0].starColor}
                        size={20}
                        rotation={8}
                      />
                      {memoriesByDay[day].length > 1 && (
                        <span
                          className="text-[10px] font-bold"
                          style={{ color: 'var(--theme-accent-warm)' }}
                        >
                          +{memoriesByDay[day].length - 1}
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Inspector (1 col) */}
        <div
          className="p-6 rounded-2xl border shadow-xs flex flex-col justify-between transition-colors duration-300"
          style={{
            backgroundColor: 'var(--theme-bg-card)',
            borderColor: 'var(--theme-border-subtle)',
          }}
        >
          <div>
            <div
              className="flex items-center justify-between border-b pb-3 mb-4"
              style={{ borderColor: 'var(--theme-border-subtle)' }}
            >
              <div>
                <span
                  className="text-[11px] uppercase tracking-wider font-semibold"
                  style={{ color: 'var(--theme-accent-warm)' }}
                >
                  Day Inspector
                </span>
                <h3
                  className="font-serif text-[20px] font-semibold"
                  style={{ color: 'var(--theme-text-primary)' }}
                >
                  {selectedDay
                    ? `${monthNames[currentMonth]} ${selectedDay}, ${currentYear}`
                    : 'Select a day'}
                </h3>
              </div>
              {selectedDay && (
                <span
                  className="text-[12px] px-2.5 py-0.5 rounded-full font-semibold border"
                  style={{
                    backgroundColor: 'var(--theme-accent-badge-bg)',
                    color: 'var(--theme-accent-badge-text)',
                    borderColor: 'var(--theme-border-subtle)',
                  }}
                >
                  {selectedDayMemories.length} {selectedDayMemories.length === 1 ? 'Star' : 'Stars'}
                </span>
              )}
            </div>

            {selectedDayMemories.length === 0 ? (
              <div className="text-center py-10 flex flex-col items-center">
                <OrigamiStar size={36} colorId="cream" rotation={10} />
                <p
                  className="text-[13px] mt-3 mb-4"
                  style={{ color: 'var(--theme-text-secondary)' }}
                >
                  No memories folded for this date yet.
                </p>
                <button
                  onClick={onOpenAddModal}
                  className="px-4 py-1.5 rounded-full text-[12px] font-semibold transition-colors"
                  style={{
                    backgroundColor: 'var(--theme-primary-container)',
                    color: 'var(--theme-primary-container-text)',
                  }}
                >
                  Fold Star for this day
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {selectedDayMemories.map((m) => {
                  const mood = MOODS[m.mood] || MOODS.peaceful;
                  return (
                    <div
                      key={m.id}
                      onClick={() => onSelectMemory(m)}
                      className="p-3.5 rounded-xl border transition-all cursor-pointer group"
                      style={{
                        backgroundColor: 'var(--theme-bg-secondary)',
                        borderColor: 'var(--theme-border-subtle)',
                      }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${mood.bgClass}`}>
                          {mood.name} {mood.emoji}
                        </span>
                        <OrigamiStar colorId={m.starColor} size={16} rotation={12} />
                      </div>
                      <h4
                        className="font-serif text-[15px] font-semibold line-clamp-1"
                        style={{ color: 'var(--theme-text-primary)' }}
                      >
                        {m.title}
                      </h4>
                      <p
                        className="font-serif italic text-[12px] line-clamp-2 mt-0.5"
                        style={{ color: 'var(--theme-text-secondary)' }}
                      >
                        “{m.body}”
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div
            className="pt-4 border-t mt-6 text-center"
            style={{ borderColor: 'var(--theme-border-subtle)' }}
          >
            <span
              className="text-[11px] italic"
              style={{ color: 'var(--theme-text-secondary)' }}
            >
              “Every day holds at least one folded blessing.”
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

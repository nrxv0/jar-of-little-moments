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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-b border-[#ebd6c7] pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d9e7ce] text-[#3e4a38] text-[12px] font-semibold mb-2">
            <Calendar className="w-4 h-4 text-[#3e4a38]" />
            <span>Gentle Days Chronicle</span>
          </div>
          <h1 className="font-serif text-[32px] sm:text-[38px] font-semibold text-[#241910] leading-tight">
            Calendar of Blessings
          </h1>
          <p className="text-[14px] text-[#444841]">
            Look back at the rhythm of tender moments gathered throughout the season.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="self-start sm:self-center flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#a9b7a0] text-[#3c4836] hover:bg-[#55624f] hover:text-[#ffffff] text-[13px] font-semibold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Fold Today's Star</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Grid (2 cols) */}
        <div className="lg:col-span-2 bg-[#ffffff] p-6 rounded-2xl border border-[#ebd6c7] shadow-xs">
          {/* Month selector */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-[24px] font-semibold text-[#241910]">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrevMonth}
                className="w-9 h-9 rounded-full hover:bg-[#ffeadb] flex items-center justify-center text-[#444841]"
                title="Previous month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextMonth}
                className="w-9 h-9 rounded-full hover:bg-[#ffeadb] flex items-center justify-center text-[#444841]"
                title="Next month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Days of week header */}
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="text-[11px] font-semibold text-[#715c1c] uppercase tracking-wider py-1">
                {d}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {/* Empty slots before first day */}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} className="h-16 sm:h-20 rounded-xl bg-[#fff8f5]/40 opacity-30"></div>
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
                  className={`h-16 sm:h-20 p-1.5 rounded-xl flex flex-col justify-between items-start transition-all relative border text-left ${
                    isSelected
                      ? 'border-[#55624f] bg-[#fff1e8] ring-2 ring-[#a9b7a0] shadow-sm'
                      : hasMemories
                      ? 'border-[#ebd6c7] bg-[#ffffff] hover:bg-[#ffeadb]/60 hover:border-[#cab067]'
                      : 'border-[#ebd6c7]/40 bg-[#fff8f5] hover:bg-[#fff1e8]'
                  }`}
                >
                  <span
                    className={`text-[12px] font-semibold px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-[#55624f] text-[#ffffff]'
                        : hasMemories
                        ? 'text-[#241910]'
                        : 'text-[#444841]/70'
                    }`}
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
                        <span className="text-[10px] text-[#715c1c] font-bold">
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
        <div className="bg-[#ffffff] p-6 rounded-2xl border border-[#ebd6c7] shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#ebd6c7]/60 pb-3 mb-4">
              <div>
                <span className="text-[11px] text-[#715c1c] uppercase tracking-wider font-semibold">
                  Day Inspector
                </span>
                <h3 className="font-serif text-[20px] font-semibold text-[#241910]">
                  {selectedDay
                    ? `${monthNames[currentMonth]} ${selectedDay}, ${currentYear}`
                    : 'Select a day'}
                </h3>
              </div>
              {selectedDay && (
                <span className="text-[12px] bg-[#fde092]/40 text-[#715c1c] px-2.5 py-0.5 rounded-full font-semibold">
                  {selectedDayMemories.length} {selectedDayMemories.length === 1 ? 'Star' : 'Stars'}
                </span>
              )}
            </div>

            {selectedDayMemories.length === 0 ? (
              <div className="text-center py-10 flex flex-col items-center">
                <OrigamiStar size={36} colorId="cream" rotation={10} />
                <p className="text-[13px] text-[#444841] mt-3 mb-4">
                  No memories folded for this date yet.
                </p>
                <button
                  onClick={onOpenAddModal}
                  className="px-4 py-1.5 rounded-full bg-[#ffeadb] text-[#715c1c] hover:bg-[#fae4d5] text-[12px] font-semibold transition-colors"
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
                      className="p-3.5 rounded-xl bg-[#fff8f5] hover:bg-[#ffeadb] border border-[#ebd6c7] transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${mood.bgClass}`}>
                          {mood.name} {mood.emoji}
                        </span>
                        <OrigamiStar colorId={m.starColor} size={16} rotation={12} />
                      </div>
                      <h4 className="font-serif text-[15px] font-semibold text-[#241910] group-hover:text-[#55624f] line-clamp-1">
                        {m.title}
                      </h4>
                      <p className="font-serif italic text-[12px] text-[#444841] line-clamp-2 mt-0.5">
                        “{m.body}”
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#ebd6c7]/60 mt-6 text-center">
            <span className="text-[11px] text-[#444841] italic">
              “Every day holds at least one folded blessing.”
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

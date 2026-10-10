import React from 'react';
import { ActiveTab } from '../types';
import { Star, PlusCircle, Settings } from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  starCount: number;
  onOpenAddModal: () => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  starCount,
  onOpenAddModal,
  onOpenSettings,
}) => {
  const [logoError, setLogoError] = React.useState(false);
  const [avatarError, setAvatarError] = React.useState(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'my-jar', label: 'My Jar' },
    { id: 'add-a-memory', label: 'Add a Memory' },
    { id: 'memory-journal', label: 'Memory Journal' },
    { id: 'calendar', label: 'Calendar' },
    { id: 'surprise-me', label: 'Surprise Me' },
    { id: 'collections', label: 'Collections' },
    { id: 'about', label: 'About' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#fff8f5] shadow-[0_2px_12px_rgba(81,67,56,0.06)] border-b border-[#ebd6c7]/60">
        <div className="h-20 max-w-[1200px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onSelectTab('my-jar')}
              className="flex items-center gap-2 text-left group transition-transform focus:outline-none"
            >
              {!logoError ? (
                <img
                  src="https://lh3.googleusercontent.com/aida/AEtjO1V-NplWfcwGuWPAJb02u5NxIxAt5tfSPQ_j-y8Sm9MlxfQQ5iNRyTjjErBLlCduo_42WZeGyWZlbdktYZIW2ugeExWRwZE48Hq4JvkKsHBoVF-G1BNZSoMtxFtQ0iEXesIuDRvisy1tckMqwbtLG0f7QLL0ZVQmI195fB5ldhBCuGqsBw_pkYVhEoVYRjwazBXG5OuxUdcBfdaI4Ddj5PP9WM-bqJ3wZ410eRKPoJFnhe-S2MQPq4jNsU8"
                  alt="Little Moments Logo"
                  className="h-8 w-auto object-contain transition-transform group-hover:rotate-12 duration-300"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="w-8 h-8 rounded-xl bg-[#fae4d5] border border-[#ebd6c7] flex items-center justify-center shadow-xs group-hover:rotate-12 transition-transform duration-300">
                  <svg className="w-5 h-5" viewBox="0 0 100 100">
                    <polygon fill="#FDE092" points="50,5 64,36 98,38 72,61 80,95 50,75 20,95 28,61 2,38 36,36" />
                    <polygon fill="#CAB067" opacity="0.6" points="50,5 50,75 20,95 28,61 2,38 36,36" />
                    <polygon fill="#FFF5C2" points="50,5 64,36 50,75" />
                  </svg>
                </div>
              )}
              <div className="flex flex-col">
                <span className="font-serif text-[20px] font-semibold text-[#241910] tracking-tight leading-tight">
                  Little Moments
                </span>
                <span className="hidden lg:block text-[11px] text-[#444841] italic font-normal tracking-wide">
                  A little place for all the good things
                </span>
              </div>
            </button>
          </div>

          {/* Center Navigation Pills */}
          <nav className="hidden xl:flex items-center gap-1 p-1 rounded-full bg-[#fff1e8]/80 border border-[#ebd6c7]/50">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'add-a-memory') {
                      onOpenAddModal();
                    } else {
                      onSelectTab(item.id);
                    }
                  }}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#ffeadb] text-[#241910] shadow-[0_1px_3px_rgba(81,67,56,0.08)]'
                      : 'text-[#444841] hover:bg-[#fae4d5]/70 hover:text-[#241910]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Stars Counter Badge */}
            <div
              onClick={() => onSelectTab('my-jar')}
              className="hidden md:flex items-center gap-1.5 bg-[#fde092]/30 text-[#715c1c] border border-[#fde092]/60 px-3.5 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer hover:bg-[#fde092]/40 transition-colors shadow-xs"
              title="Total folded stars inside jar"
            >
              <Star className="w-4 h-4 text-[#cab067] fill-[#cab067]" />
              <span>{starCount} Little Stars Collected</span>
            </div>

            {/* Add Moment CTA Button */}
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 bg-[#a9b7a0] text-[#3c4836] hover:bg-[#55624f] hover:text-[#ffffff] px-4 py-1.5 rounded-full text-[13px] font-semibold shadow-[0_2px_6px_-1px_rgba(81,67,56,0.12)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Add Moment</span>
            </button>

            {/* User Avatar & Settings */}
            <div className="flex items-center gap-1 pl-1">
              <button
                onClick={onOpenSettings}
                className="relative rounded-full focus:outline-none"
                title="Your sanctuary profile"
              >
                {!avatarError ? (
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaCKJG-yxuRZk5LhmICP4s3pr5lQhDyJxn6mOvfaDAsso9IE6LHUsYly5Ayfr206gefaAxDvDk6m2iCOK7j0lV_NTAU1JG8jWKuHbJNiTElZ7-dPDoHzsjCdHp_EzG1m1--dJ73w81ozsgQYya7Ga8fjEuf1Xpm0NE1qFn3kJ3Rt6Um_cTzgWC3eKGXtGP-BwYowh6SLI6W7Xr752swgqPaHJSMltCv2S4Aqi-n_kLO-uUtN37z5mk"
                    alt="Profile"
                    className="w-8 h-8 rounded-full object-cover shadow-[0_1px_3px_rgba(81,67,56,0.15)] ring-2 ring-[#fff1e8]"
                    onError={() => setAvatarError(true)}
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#fae4d5] border border-[#ebd6c7] text-[#715c1c] flex items-center justify-center text-[12px] font-bold shadow-xs ring-2 ring-[#fff1e8]">
                    ✧
                  </div>
                )}
              </button>
              <button
                onClick={onOpenSettings}
                className="w-8 h-8 flex items-center justify-center rounded-full text-[#444841] hover:bg-[#ffeadb] hover:text-[#241910] transition-colors"
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Horizontal Scroll Nav Strip for screens < xl */}
      <div className="xl:hidden fixed top-20 left-0 right-0 z-30 bg-[#fff8f5] border-b border-[#ebd6c7]/60 px-3 py-2 overflow-x-auto scrollbar-none flex items-center gap-1.5 shadow-xs">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'add-a-memory') {
                  onOpenAddModal();
                } else {
                  onSelectTab(item.id);
                }
              }}
              className={`px-3 py-1 rounded-full text-[12px] font-semibold whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[#ffeadb] text-[#241910] shadow-xs'
                  : 'text-[#444841] hover:bg-[#fae4d5]/60'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </>
  );
};

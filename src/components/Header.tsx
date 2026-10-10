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
      <header
        className="fixed top-0 left-0 right-0 z-40 shadow-[0_2px_12px_rgba(0,0,0,0.06)] border-b transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-nav-bg)',
          borderColor: 'var(--theme-nav-border)',
        }}
      >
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
                <div
                  className="w-8 h-8 rounded-xl border flex items-center justify-center shadow-xs group-hover:rotate-12 transition-transform duration-300"
                  style={{
                    backgroundColor: 'var(--theme-bg-card-elevated)',
                    borderColor: 'var(--theme-border-subtle)',
                  }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 100 100">
                    <polygon fill="#FDE092" points="50,5 64,36 98,38 72,61 80,95 50,75 20,95 28,61 2,38 36,36" />
                    <polygon fill="#CAB067" opacity="0.6" points="50,5 50,75 20,95 28,61 2,38 36,36" />
                    <polygon fill="#FFF5C2" points="50,5 64,36 50,75" />
                  </svg>
                </div>
              )}
              <div className="flex flex-col">
                <span
                  className="font-serif text-[20px] font-semibold tracking-tight leading-tight transition-colors duration-300"
                  style={{ color: 'var(--theme-text-primary)' }}
                >
                  Little Moments
                </span>
                <span
                  className="hidden lg:block text-[11px] italic font-normal tracking-wide transition-colors duration-300"
                  style={{ color: 'var(--theme-text-secondary)' }}
                >
                  A little place for all the good things
                </span>
              </div>
            </button>
          </div>

          {/* Center Navigation Pills */}
          <nav
            className="hidden xl:flex items-center gap-1 p-1 rounded-full border transition-colors duration-300"
            style={{
              backgroundColor: 'var(--theme-bg-secondary)',
              borderColor: 'var(--theme-border-subtle)',
            }}
          >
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
                  className="px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all duration-200"
                  style={{
                    backgroundColor: isActive ? 'var(--theme-nav-active-bg)' : 'transparent',
                    color: isActive ? 'var(--theme-nav-active-text)' : 'var(--theme-nav-inactive-text)',
                    boxShadow: isActive ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                  }}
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
              className="hidden md:flex items-center gap-1.5 border px-3.5 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition-colors shadow-xs"
              style={{
                backgroundColor: 'var(--theme-accent-badge-bg)',
                color: 'var(--theme-accent-badge-text)',
                borderColor: 'var(--theme-accent-badge-border)',
              }}
              title="Total folded stars inside jar"
            >
              <Star className="w-4 h-4 fill-current text-current" />
              <span>{starCount} Little Stars Collected</span>
            </div>

            {/* Add Moment CTA Button */}
            <button
              onClick={onOpenAddModal}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-semibold shadow-xs transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: 'var(--theme-primary-bg)',
                color: 'var(--theme-primary-text)',
              }}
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
                    className="w-8 h-8 rounded-full object-cover shadow-[0_1px_3px_rgba(0,0,0,0.15)] ring-2"
                    style={{
                      // @ts-ignore
                      '--tw-ring-color': 'var(--theme-border-subtle)',
                    }}
                    onError={() => setAvatarError(true)}
                  />
                ) : (
                  <div
                    className="w-8 h-8 rounded-full border flex items-center justify-center text-[12px] font-bold shadow-xs ring-2"
                    style={{
                      backgroundColor: 'var(--theme-bg-card-elevated)',
                      borderColor: 'var(--theme-border-subtle)',
                      color: 'var(--theme-accent-warm)',
                    }}
                  >
                    ✧
                  </div>
                )}
              </button>
              <button
                onClick={onOpenSettings}
                className="w-8 h-8 flex items-center justify-center rounded-full transition-colors"
                style={{
                  color: 'var(--theme-text-secondary)',
                }}
                title="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Horizontal Scroll Nav Strip for screens < xl */}
      <div
        className="xl:hidden fixed top-20 left-0 right-0 z-30 border-b px-3 py-2 overflow-x-auto scrollbar-none flex items-center gap-1.5 shadow-xs transition-colors duration-300"
        style={{
          backgroundColor: 'var(--theme-nav-bg)',
          borderColor: 'var(--theme-nav-border)',
        }}
      >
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
              className="px-3 py-1 rounded-full text-[12px] font-semibold whitespace-nowrap transition-colors"
              style={{
                backgroundColor: isActive ? 'var(--theme-nav-active-bg)' : 'transparent',
                color: isActive ? 'var(--theme-nav-active-text)' : 'var(--theme-nav-inactive-text)',
                boxShadow: isActive ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </>
  );
};

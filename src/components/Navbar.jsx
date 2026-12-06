import React from 'react';
import {
  Search,
  Home,
  LayoutGrid,
  AlertCircle,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';

export default function Navbar({ activePage, onNavigate, totalItems }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'items', label: `All Items (${totalItems})`, mobileLabel: 'All Items', icon: LayoutGrid },
    { id: 'report-lost', label: 'Report Lost', mobileLabel: 'Lost', icon: AlertCircle },
    { id: 'report-found', label: 'Report Found', mobileLabel: 'Found', icon: CheckCircle2 },
  ];

  return (
    <>
      {/* Top Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left transition-transform hover:scale-[1.01] focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-500 text-sunny-300 shadow-md shadow-brand-500/25">
              <Search className="h-5 w-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold tracking-tight text-brand-900">
                  Campus <span className="text-brand-600">Khoj</span>
                </span>
                <span className="rounded-full bg-sunny-300 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-brand-900">
                  GGGI
                </span>
              </div>
              <p className="flex items-center gap-1 text-[11px] font-medium text-slate-500">
                <GraduationCap className="h-3 w-3 text-brand-600" />
                Gyan Ganga, Jabalpur
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-brand-700 text-white shadow-md shadow-brand-700/25'
                      : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile Quick Action Pill */}
          <button
            type="button"
            onClick={() => onNavigate('items')}
            className="flex items-center gap-1.5 rounded-full bg-sunny-400 px-3.5 py-1.5 text-xs font-extrabold text-brand-900 shadow-sm transition hover:bg-sunny-300 md:hidden"
          >
            <Search className="h-3.5 w-3.5" />
            Browse ({totalItems})
          </button>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-100 bg-white/95 px-2 py-1.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-bold transition-all ${
                  isActive
                    ? 'bg-brand-700 text-white shadow-sm'
                    : 'text-slate-500 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                <Icon className="mb-0.5 h-4 w-4" />
                <span>{item.mobileLabel || item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

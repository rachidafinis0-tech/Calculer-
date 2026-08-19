import React, { useState } from 'react';
import {
  Search,
  Calculator,
  Moon,
  Sun,
  Bookmark,
  Menu,
  X,
  ChevronDown,
  TrendingUp,
  HeartPulse,
  Binary,
  ArrowRightLeft,
  BookOpen,
  Eye,
  EyeOff,
} from 'lucide-react';
import { CATEGORIES_META } from '../../data/calculatorsData';
import { CurrencySymbol, UnitSystem } from '../../types';

interface HeaderProps {
  onNavigate: (path: string) => void;
  currentPath: string;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  savedCount: number;
  currency: CurrencySymbol;
  onChangeCurrency: (c: CurrencySymbol) => void;
  unitSystem: UnitSystem;
  onChangeUnitSystem: (u: UnitSystem) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  adFreeMode: boolean;
  onToggleAdFreeMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  currentPath,
  onOpenSearch,
  onOpenSaved,
  savedCount,
  currency,
  onChangeCurrency,
  unitSystem,
  onChangeUnitSystem,
  isDarkMode,
  onToggleDarkMode,
  adFreeMode,
  onToggleAdFreeMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'finance':
        return <TrendingUp className="w-4 h-4 text-emerald-500" />;
      case 'health':
        return <HeartPulse className="w-4 h-4 text-rose-500" />;
      case 'math':
        return <Binary className="w-4 h-4 text-indigo-500" />;
      case 'conversion':
        return <ArrowRightLeft className="w-4 h-4 text-amber-500" />;
      default:
        return null;
    }
  };

  const navLinks = [
    { label: 'Financial', path: '/financial-calculators', id: 'finance' },
    { label: 'Health & Fitness', path: '/health-calculators', id: 'health' },
    { label: 'Math', path: '/math-calculators', id: 'math' },
    { label: 'Conversions', path: '/conversion-calculators', id: 'conversion' },
    { label: 'Blog', path: '/blog' },
    { label: 'About', path: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      {/* Top Utility Announcement Bar */}
      <div className="bg-slate-900 text-slate-300 dark:bg-slate-950 px-4 py-1.5 text-xs font-medium border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="truncate">CalcPulse: 47+ Free Interactive Calculators with Real-Time Math & Formulas</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Ad Mode Toggle */}
          <button
            onClick={onToggleAdFreeMode}
            className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors"
            title="Toggle between regular monetized mode and clean ad-free view"
          >
            {adFreeMode ? (
              <>
                <Eye className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-semibold">Ad-Free Mode</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Monetized View</span>
              </>
            )}
          </button>

          <span className="text-slate-600 hidden sm:inline">|</span>

          {/* Unit Toggle */}
          <div className="hidden sm:flex items-center gap-1 text-[11px]">
            <span className="text-slate-400">Units:</span>
            <button
              onClick={() => onChangeUnitSystem('imperial')}
              className={`px-1.5 py-0.5 rounded ${unitSystem === 'imperial' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              US/Imp
            </button>
            <button
              onClick={() => onChangeUnitSystem('metric')}
              className={`px-1.5 py-0.5 rounded ${unitSystem === 'metric' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
            >
              Metric
            </button>
          </div>

          <span className="text-slate-600 hidden sm:inline">|</span>

          {/* Currency Toggle */}
          <div className="hidden sm:flex items-center gap-1 text-[11px]">
            <span className="text-slate-400">Cur:</span>
            {(['$', '€', '£', '¥', '₹'] as CurrencySymbol[]).map((cur) => (
              <button
                key={cur}
                onClick={() => onChangeCurrency(cur)}
                className={`px-1.5 py-0.5 rounded font-mono ${currency === cur ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2.5 cursor-pointer select-none group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-indigo-600 p-0.5 shadow-md group-hover:shadow-emerald-500/20 transition-all">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-white">
              <Calculator className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                Calc<span className="text-emerald-600 dark:text-emerald-400">Pulse</span>
              </span>
              <span className="text-[10px] px-1.5 py-0.5 font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-sm">
                Hub
              </span>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 -mt-0.5 font-medium hidden sm:block">
              Precise • Instant • Free
            </p>
          </div>
        </div>

        {/* Desktop Search Trigger */}
        <button
          onClick={onOpenSearch}
          className="hidden md:flex items-center justify-between w-full max-w-xs lg:max-w-sm px-3.5 py-2 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/70 rounded-xl text-xs text-slate-500 dark:text-slate-400 transition-all cursor-pointer shadow-xs"
        >
          <div className="flex items-center gap-2 truncate">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">Search 47+ calculators...</span>
          </div>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
            Ctrl+K
          </kbd>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path;
            return (
              <button
                key={link.path}
                onClick={() => onNavigate(link.path)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                {link.id && getCategoryIcon(link.id)}
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mobile Search Button */}
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            title="Search Calculators"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Saved History Drawer Trigger */}
          <button
            onClick={onOpenSaved}
            className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Saved Calculations"
          >
            <Bookmark className="w-5 h-5" />
            {savedCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-emerald-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                {savedCount}
              </span>
            )}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-2 animate-in slide-in-from-top-2 duration-150">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-1">
            Browse Categories
          </div>
          {CATEGORIES_META.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onNavigate(`/${cat.slug}`);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                {getCategoryIcon(cat.id)}
                <div>
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {cat.name}
                  </div>
                  <div className="text-xs text-slate-400">{cat.count} Calculators</div>
                </div>
              </div>
              <span className="text-xs font-bold text-slate-400">→</span>
            </button>
          ))}

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => {
                onNavigate('/blog');
                setMobileMenuOpen(false);
              }}
              className="p-2 text-center rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
            >
              Educational Blog
            </button>
            <button
              onClick={() => {
                onNavigate('/about');
                setMobileMenuOpen(false);
              }}
              className="p-2 text-center rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
            >
              About CalcPulse
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

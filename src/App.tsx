import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { CategoryGrid } from './components/home/CategoryGrid';
import { FeaturedCalculators } from './components/home/FeaturedCalculators';
import { CalculatorContainer } from './components/calculators/CalculatorContainer';
import { CategoryPage } from './components/category/CategoryPage';
import { BlogPage } from './components/blog/BlogPage';
import { StaticPages } from './components/pages/StaticPages';
import { SearchModal } from './components/search/SearchModal';
import { SavedCalculationsModal } from './components/history/SavedCalculationsModal';
import { AdBanner } from './components/layout/AdBanner';
import {
  CATEGORIES_META,
  CALCULATORS_DATA,
  getCategoryBySlug,
  getCalculatorBySlug,
} from './data/calculatorsData';
import { CurrencySymbol, UnitSystem, SavedCalculation } from './types';

export default function App() {
  // Current route pathname
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);

  // Global preferences
  const [currency, setCurrency] = useState<CurrencySymbol>(() => {
    return (localStorage.getItem('calcpulse_currency') as CurrencySymbol) || '$';
  });

  const [unitSystem, setUnitSystem] = useState<UnitSystem>(() => {
    return (localStorage.getItem('calcpulse_units') as UnitSystem) || 'imperial';
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('calcpulse_dark');
    if (saved !== null) return saved === 'true';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [adFreeMode, setAdFreeMode] = useState<boolean>(() => {
    return localStorage.getItem('calcpulse_adfree') === 'true';
  });

  // Saved calculations history
  const [savedCalculations, setSavedCalculations] = useState<SavedCalculation[]>(() => {
    try {
      const saved = localStorage.getItem('calcpulse_saved_calcs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('calcpulse_dark', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('calcpulse_dark', 'false');
    }
  }, [isDarkMode]);

  // Persist currency
  const handleCurrencyChange = (c: CurrencySymbol) => {
    setCurrency(c);
    localStorage.setItem('calcpulse_currency', c);
  };

  // Persist unit system
  const handleUnitChange = (u: UnitSystem) => {
    setUnitSystem(u);
    localStorage.setItem('calcpulse_units', u);
  };

  // Persist ad-free mode
  const handleToggleAdFree = () => {
    setAdFreeMode((prev) => {
      const next = !prev;
      localStorage.setItem('calcpulse_adfree', String(next));
      return next;
    });
  };

  // Save calculation helper
  const handleSaveCalculation = (summary: string, inputs: any, results: any) => {
    const newEntry: SavedCalculation = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      calculatorId: currentPath,
      calculatorName: summary.split('=')[0]?.trim() || 'Calculation',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      summary,
      inputs,
      results,
    };
    const updated = [newEntry, ...savedCalculations];
    setSavedCalculations(updated);
    localStorage.setItem('calcpulse_saved_calcs', JSON.stringify(updated));
  };

  const handleDeleteSaved = (id: string) => {
    const updated = savedCalculations.filter((c) => c.id !== id);
    setSavedCalculations(updated);
    localStorage.setItem('calcpulse_saved_calcs', JSON.stringify(updated));
  };

  const handleClearAllSaved = () => {
    setSavedCalculations([]);
    localStorage.removeItem('calcpulse_saved_calcs');
  };

  // Navigation helper
  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Popstate listener for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global keyboard shortcuts (Ctrl+K or Cmd+K to open search)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // ROUTE PARSING
  const renderCurrentView = () => {
    const cleanPath = currentPath.replace(/^\//, '').replace(/\/$/, '');
    const parts = cleanPath ? cleanPath.split('/') : [];

    // Homepage
    if (parts.length === 0 || cleanPath === '') {
      return (
        <main>
          <HeroSection onNavigate={navigate} onOpenSearch={() => setIsSearchOpen(true)} />
          <AdBanner position="top" adFreeMode={adFreeMode} />
          <FeaturedCalculators onNavigate={navigate} />
          <AdBanner position="middle" adFreeMode={adFreeMode} />
          <CategoryGrid onNavigate={navigate} />
        </main>
      );
    }

    // Static pages
    if (['about', 'contact', 'privacy-policy', 'terms-of-service', 'sitemap'].includes(parts[0])) {
      return (
        <StaticPages
          pageType={parts[0] as any}
          onNavigate={navigate}
        />
      );
    }

    // Blog pages
    if (parts[0] === 'blog') {
      return (
        <BlogPage
          currentPath={currentPath}
          adFreeMode={adFreeMode}
          onNavigate={navigate}
        />
      );
    }

    // Category page: `/financial-calculators`, etc.
    if (parts.length === 1) {
      const category = getCategoryBySlug(parts[0]);
      if (category) {
        return (
          <CategoryPage
            category={category}
            adFreeMode={adFreeMode}
            onNavigate={navigate}
          />
        );
      }
    }

    // Calculator page: `/financial-calculators/mortgage-calculator` or single-level slug
    if (parts.length >= 2) {
      const calcSlug = parts[1];
      const calculator = getCalculatorBySlug(calcSlug);
      if (calculator) {
        return (
          <CalculatorContainer
            calculator={calculator}
            currency={currency}
            unitSystem={unitSystem}
            adFreeMode={adFreeMode}
            onNavigate={navigate}
            onSaveCalculation={handleSaveCalculation}
          />
        );
      }
    }

    // Fallback: search by single slug
    if (parts.length === 1) {
      const calcDirect = getCalculatorBySlug(parts[0]);
      if (calcDirect) {
        return (
          <CalculatorContainer
            calculator={calcDirect}
            currency={currency}
            unitSystem={unitSystem}
            adFreeMode={adFreeMode}
            onNavigate={navigate}
            onSaveCalculation={handleSaveCalculation}
          />
        );
      }
    }

    // Fallback 404: Not found
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">404</h1>
        <p className="text-sm text-slate-500 mt-2">Calculator or page not found.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 transition-colors"
        >
          Return to Homepage
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors antialiased">
      {/* Universal Header Navigation */}
      <Header
        onNavigate={navigate}
        currentPath={currentPath}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        savedCount={savedCalculations.length}
        currency={currency}
        onChangeCurrency={handleCurrencyChange}
        unitSystem={unitSystem}
        onChangeUnitSystem={handleUnitChange}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        adFreeMode={adFreeMode}
        onToggleAdFreeMode={handleToggleAdFree}
      />

      {/* Main Dynamic Viewport */}
      <div className="flex-1">
        {renderCurrentView()}
      </div>

      {/* Universal Comprehensive Footer */}
      <Footer onNavigate={navigate} adFreeMode={adFreeMode} />

      {/* Instant Search Palette Modal (Ctrl+K) */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectCalculator={(slug) => {
          const calc = getCalculatorBySlug(slug);
          if (calc) {
            navigate(`/${calc.categorySlug}/${calc.slug}`);
          }
        }}
        onSelectCategory={(categorySlug) => {
          navigate(`/${categorySlug}`);
        }}
      />

      {/* Saved Calculations & Bookmarks History Drawer */}
      <SavedCalculationsModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedCalculations={savedCalculations}
        onDeleteCalculation={handleDeleteSaved}
        onClearAll={handleClearAllSaved}
        onSelectCalculation={(calcPath) => {
          navigate(calcPath);
          setIsSavedOpen(false);
        }}
      />
    </div>
  );
}

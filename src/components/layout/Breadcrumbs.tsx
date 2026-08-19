import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { BreadcrumbItem } from '../../types';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (path: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="w-full py-2.5 mb-4 border-b border-slate-200/60 dark:border-slate-800/80">
      <ol className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <li className="flex items-center">
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100 transition-colors font-medium"
            title="Go to Homepage"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
        </li>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
              {isLast ? (
                <span className="font-semibold text-slate-900 dark:text-slate-100 truncate max-w-[240px] sm:max-w-none">
                  {item.label}
                </span>
              ) : (
                <button
                  onClick={() => onNavigate(item.path)}
                  className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors font-medium truncate max-w-[180px] sm:max-w-none"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

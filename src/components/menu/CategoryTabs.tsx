import { motion } from 'framer-motion';
import { menuCategories } from '../../data/menuData';
import type { MenuItem } from '../../types';

type Filter = MenuItem['category'] | 'all';

export default function CategoryTabs({
  active,
  onChange,
}: {
  active: Filter;
  onChange: (value: Filter) => void;
}) {
  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All' },
    ...menuCategories.map((c) => ({ id: c.id, label: c.label })),
  ];

  return (
    <div
      role="tablist"
      aria-label="Menu categories"
      className="flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/60 p-1.5 ring-1 ring-espresso/5"
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
              isActive ? 'text-cream' : 'text-espresso/70 hover:text-espresso'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="category-pill"
                className="absolute inset-0 rounded-full bg-espresso"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

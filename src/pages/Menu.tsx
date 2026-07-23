import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Coffee } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import Container from '../components/common/Container';
import CategoryTabs from '../components/menu/CategoryTabs';
import MenuItemCard from '../components/menu/MenuItemCard';
import { menuItems } from '../data/menuData';
import type { MenuItem } from '../types';

type Filter = MenuItem['category'] | 'all';

export default function Menu() {
  const [category, setCategory] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = category === 'all' || item.category === category;
      const matchesQuery = item.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="Full Menu"
        title="Something hot, for every craving"
        subtitle="Every item is prepared fresh through the day — availability updates in real time at the counter."
      />

      <section className="relative bg-cream py-16 sm:py-20">
        <Container>
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-full max-w-sm">
              <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the menu…"
                aria-label="Search the menu"
                className="w-full rounded-full border border-espresso/10 bg-white/70 py-3 pl-11 pr-4 text-sm text-espresso placeholder:text-espresso/40 shadow-sm outline-none transition-shadow focus:shadow-md focus-visible:outline-2 focus-visible:outline-ember"
              />
            </div>
            <CategoryTabs active={category} onChange={setCategory} />
          </div>

          <div className="mt-14">
            <AnimatePresence mode="wait">
              {filtered.length > 0 ? (
                <motion.div
                  key={category + query}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {filtered.map((item, i) => (
                    <MenuItemCard key={item.id} item={item} index={i} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center gap-4 py-20 text-center"
                >
                  <Coffee size={40} className="text-coffee-light" />
                  <p className="font-display text-xl text-espresso">Nothing matches “{query}”</p>
                  <p className="text-sm text-espresso/60">Try a different search or browse another category.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Container>
      </section>
    </>
  );
}

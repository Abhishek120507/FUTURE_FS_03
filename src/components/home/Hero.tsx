import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import { SteamWisp } from '../common/SteamMotif';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative flex h-[100svh] min-h-[640px] items-center overflow-hidden bg-espresso-dark">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1600&h=1000&fit=crop&q=80"
          alt="Indian tea and snacks spread"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-dark via-espresso-dark/70 to-espresso-dark/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-dark/80 via-transparent to-espresso-dark/50" />
        <div className="absolute inset-0 bg-espresso-dark/40" />
      </motion.div>

      <div className="grain-overlay" />

      {/* Signature steam wisps rising in the hero */}
      <div className="pointer-events-none absolute bottom-0 right-[12%] hidden text-cream/70 sm:block">
        <SteamWisp className="h-24 w-10" delay={0} />
      </div>
      <div className="pointer-events-none absolute bottom-6 right-[18%] hidden text-cream/50 sm:block">
        <SteamWisp className="h-16 w-8" delay={0.8} />
      </div>

      <motion.div style={{ opacity }} className="relative z-10 w-full">
        <Container>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cream/90 backdrop-blur-sm"
          >
            <MapPin size={13} className="text-ember" />
            Hormavu, Bengaluru
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-balance font-display text-5xl font-semibold leading-[1.05] text-cream sm:text-6xl md:text-7xl"
          >
            Tea &amp; Snacks Spot
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-balance font-display text-xl italic leading-relaxed text-cream/85 sm:text-2xl"
          >
            Freshly brewed tea, crispy snacks, happy moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link to="/menu">
              <Button variant="primary" icon={<ArrowRight size={16} />}>
                View Menu
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline">Visit Us</Button>
            </Link>
          </motion.div>
        </Container>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-cream/60 sm:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-9 w-[1.5px] animate-pulse bg-cream/40" />
      </motion.div>
    </section>
  );
}

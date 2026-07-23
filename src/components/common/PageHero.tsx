import { motion } from 'framer-motion';
import Container from './Container';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-espresso pb-20 pt-36 sm:pb-24 sm:pt-40">
      <div className="grain-overlay" />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #FF9800 0, transparent 40%), radial-gradient(circle at 80% 60%, #FF9800 0, transparent 35%)',
        }}
      />
      <Container className="relative text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.3em] text-ember"
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-balance font-display text-4xl font-semibold text-cream sm:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-xl text-balance text-sm leading-relaxed text-cream/70 sm:text-base"
          >
            {subtitle}
          </motion.p>
        )}
      </Container>
    </section>
  );
}

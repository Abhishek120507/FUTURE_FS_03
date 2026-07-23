import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      {eyebrow && (
        <span
          className={`mb-3 inline-block font-body text-xs font-bold uppercase tracking-[0.25em] ${
            light ? 'text-ember' : 'text-coffee'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-balance font-display text-4xl font-semibold leading-[1.1] sm:text-5xl ${
          light ? 'text-cream' : 'text-espresso'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-balance text-base leading-relaxed sm:text-lg ${light ? 'text-cream/75' : 'text-espresso/70'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

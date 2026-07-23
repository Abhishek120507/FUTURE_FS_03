import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Coffee } from 'lucide-react';

export default function AuthLayout({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-espresso-dark px-4 py-28">
      <img
        src="https://loremflickr.com/1600/1200/coffee-beans,dark/all?lock=88"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso-dark/95 via-espresso-dark/85 to-espresso-dark/95" />
      <div className="grain-overlay" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md rounded-[var(--radius-cafe)] border border-cream/15 bg-cream/10 p-8 shadow-2xl backdrop-blur-2xl sm:p-10"
      >
        <Link to="/" className="mb-6 flex items-center justify-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ember text-espresso-dark">
            <Coffee size={18} />
          </span>
          <span className="font-display text-lg font-semibold text-cream">Tea &amp; Snacks Spot</span>
        </Link>

        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-ember">{eyebrow}</span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-cream">{title}</h1>
          <p className="mt-2 text-sm text-cream/60">{subtitle}</p>
        </div>

        <div className="mt-8">{children}</div>

        <div className="mt-6 text-center text-sm text-cream/60">{footer}</div>
      </motion.div>
    </section>
  );
}

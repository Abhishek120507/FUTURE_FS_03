import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, ArrowLeft } from 'lucide-react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import { SteamWisp } from '../components/common/SteamMotif';

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-espresso-dark py-32">
      <div className="grain-overlay" />
      <div className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 text-cream/30">
        <SteamWisp className="h-24 w-10" />
      </div>
      <Container className="relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-ember text-espresso-dark">
            <Coffee size={28} />
          </span>
          <h1 className="mt-6 font-display text-6xl font-semibold text-cream sm:text-7xl">404</h1>
          <p className="mt-3 text-balance font-display text-xl italic text-cream/80">
            This cup ran empty — the page you're after doesn't exist.
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-cream/50">
            It may have been moved, or the link might be off by a letter. Let's get you back to something warm.
          </p>
          <Link to="/" className="mt-8 inline-block">
            <Button variant="primary" icon={<ArrowLeft size={16} />} iconPosition="left">
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

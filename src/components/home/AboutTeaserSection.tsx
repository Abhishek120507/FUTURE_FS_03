import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import SkeletonImage from '../common/SkeletonImage';

export default function AboutTeaserSection() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-28">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[5/4] overflow-hidden rounded-[var(--radius-cafe)] shadow-2xl shadow-espresso/20">
            <SkeletonImage
              src="https://loremflickr.com/900/720/family-run-tea-shop,owner/all?lock=301"
              alt="The family behind Tea & Snacks Spot at their counter"
              className="h-full w-full"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden w-44 rounded-2xl bg-espresso p-5 text-cream shadow-xl sm:block">
            <p className="font-display text-3xl font-semibold text-ember">3rd</p>
            <p className="mt-1 text-xs leading-snug text-cream/70">Generation family recipes, still handwritten</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.25em] text-coffee">Our Story</span>
          <h2 className="text-balance font-display text-4xl font-semibold leading-[1.1] text-espresso sm:text-5xl">
            A family counter, brewing the same recipes since 1994
          </h2>
          <p className="mt-6 text-balance text-base leading-relaxed text-espresso/70">
            What began as a single kettle and a borrowed pushcart in Hormavu has grown into a
            neighbourhood institution — without losing the handwritten recipes or the habit of remembering
            regulars by their usual order.
          </p>
          <Link to="/about" className="mt-8 inline-block">
            <Button variant="secondary" icon={<ArrowRight size={16} />}>
              Read Our Story
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

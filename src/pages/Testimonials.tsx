import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import Container from '../components/common/Container';
import SkeletonImage from '../components/common/SkeletonImage';
import RatingStars from '../components/common/RatingStars';
import Button from '../components/common/Button';
import { testimonials } from '../data/testimonialsData';
import { buildWhatsAppGeneralLink } from '../lib/siteConfig';

export default function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Kind words from the counter"
        subtitle="Real feedback from the people who stop by most — students, office workers, and neighbours."
      />

      <section className="relative bg-cream py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="relative flex flex-col rounded-[var(--radius-cafe)] bg-white/70 p-7 shadow-sm ring-1 ring-espresso/5 transition-shadow hover:shadow-lg"
              >
                <Quote className="text-ember/60" size={26} />
                <blockquote className="mt-4 flex-1 text-balance text-sm leading-relaxed text-espresso/75">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <SkeletonImage src={t.avatar} alt={`${t.name} avatar`} className="h-12 w-12 shrink-0 rounded-full ring-2 ring-beige" />
                  <div>
                    <p className="text-sm font-semibold text-espresso">{t.name}</p>
                    <p className="text-xs text-espresso/50">{t.role}</p>
                  </div>
                  <div className="ml-auto">
                    <RatingStars rating={t.rating} size={13} />
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 rounded-[var(--radius-cafe)] bg-beige px-8 py-12 text-center">
            <h2 className="font-display text-2xl font-semibold text-espresso sm:text-3xl">Enjoyed your visit?</h2>
            <p className="max-w-md text-sm text-espresso/65">
              Tell us about it on WhatsApp — we read every message and share the kind ones with the whole team.
            </p>
            <a href={buildWhatsAppGeneralLink()} target="_blank" rel="noreferrer">
              <Button variant="secondary">Share Your Feedback</Button>
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}

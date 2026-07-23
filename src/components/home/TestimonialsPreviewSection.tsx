import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Quote, ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import RatingStars from '../common/RatingStars';
import SkeletonImage from '../common/SkeletonImage';
import { testimonials } from '../../data/testimonialsData';

export default function TestimonialsPreviewSection() {
  const featured = testimonials.slice(0, 3);
  return (
    <section className="relative bg-espresso py-24 sm:py-28">
      <div className="grain-overlay" />
      <Container className="relative">
        <SectionHeading eyebrow="Loved Locally" title="What our regulars say" light />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[var(--radius-cafe)] bg-cream/5 p-7 ring-1 ring-cream/10 backdrop-blur-sm"
            >
              <Quote className="text-ember/70" size={26} />
              <blockquote className="mt-4 text-balance text-sm leading-relaxed text-cream/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <SkeletonImage src={t.avatar} alt={`${t.name} avatar`} className="h-11 w-11 shrink-0 rounded-full" />
                <div>
                  <p className="text-sm font-semibold text-cream">{t.name}</p>
                  <p className="text-xs text-cream/50">{t.role}</p>
                </div>
                <div className="ml-auto">
                  <RatingStars rating={t.rating} size={12} />
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link to="/testimonials">
            <Button variant="primary" icon={<ArrowRight size={16} />}>
              Read All Reviews
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}

import { motion } from 'framer-motion';
import { MessageCircle, MapPin } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import { buildWhatsAppGeneralLink, siteConfig } from '../../lib/siteConfig';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-beige py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[var(--radius-cafe)] bg-espresso px-8 py-14 text-center sm:px-16"
        >
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-ember/10" style={{ animation: 'float-slow 6s ease-in-out infinite' }} />
          <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-ember/10" style={{ animation: 'float-slow 7s ease-in-out infinite 1s' }} />

          <h2 className="relative text-balance font-display text-3xl font-semibold text-cream sm:text-4xl">
            Craving something warm right now?
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-balance text-sm text-cream/70 sm:text-base">
            Order ahead on WhatsApp or drop by {siteConfig.address.city} — the kettle's always on.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={buildWhatsAppGeneralLink()} target="_blank" rel="noreferrer">
              <Button variant="primary" icon={<MessageCircle size={16} />}>
                Order on WhatsApp
              </Button>
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.mapEmbedQuery)}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="outline" icon={<MapPin size={16} />}>
                Get Directions
              </Button>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

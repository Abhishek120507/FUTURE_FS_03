import { motion } from 'framer-motion';
import { Phone, Mail, Clock, MapPin, MessageCircle, Navigation } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import { buildWhatsAppGeneralLink, siteConfig } from '../lib/siteConfig';

export default function Contact() {
  const mapQuery = encodeURIComponent(siteConfig.address.mapEmbedQuery);
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Find us in Nandam Colony, Hormavu"
        subtitle="Call ahead, message us on WhatsApp, or simply walk in — we're a five minute stop for most of the neighbourhood."
      />

      <section className="relative bg-cream py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2"
          >
            <div className="rounded-[var(--radius-cafe)] bg-white/70 p-7 ring-1 ring-espresso/5">
              <h2 className="font-display text-2xl font-semibold text-espresso">Reach out directly</h2>

              <ul className="mt-6 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-ember">
                    <MapPin size={19} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso">Address</p>
                    <p className="text-sm text-espresso/65">
                      {siteConfig.address.line1}, {siteConfig.address.line2}
                      <br />
                      {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.pin}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-ember">
                    <Phone size={19} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso">Phone</p>
                    <a href={`tel:${siteConfig.phoneRaw}`} className="text-sm text-espresso/65 hover:text-ember-dark">
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-ember">
                    <Mail size={19} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="text-sm text-espresso/65 hover:text-ember-dark">
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-ember">
                    <Clock size={19} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-espresso">Business Hours</p>
                    {siteConfig.hours.map((h) => (
                      <p key={h.day} className="text-sm text-espresso/65">
                        {h.day}: <span className="text-espresso/80">{h.time}</span>
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <a href={`tel:${siteConfig.phoneRaw}`}>
                  <Button variant="secondary" icon={<Phone size={15} />} className="w-full text-xs">
                    Call
                  </Button>
                </a>
                <a href={buildWhatsAppGeneralLink()} target="_blank" rel="noreferrer">
                  <Button variant="primary" icon={<MessageCircle size={15} />} className="w-full text-xs">
                    WhatsApp
                  </Button>
                </a>
                <a href={`mailto:${siteConfig.email}`}>
                  <Button variant="ghost" icon={<Mail size={15} />} className="w-full bg-beige text-xs">
                    Email
                  </Button>
                </a>
                <a href={directionsUrl} target="_blank" rel="noreferrer">
                  <Button variant="ghost" icon={<Navigation size={15} />} className="w-full bg-beige text-xs">
                    Directions
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[var(--radius-cafe)] shadow-lg ring-1 ring-espresso/5 lg:col-span-3"
          >
            <iframe
              title="Tea & Snacks Spot location"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-[420px] w-full grayscale-[15%] sm:h-full sm:min-h-[520px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </Container>
      </section>
    </>
  );
}

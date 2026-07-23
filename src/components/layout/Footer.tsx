import { Link } from 'react-router-dom';
import { Coffee, Camera, Globe2, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';
import Container from '../common/Container';
import { siteConfig } from '../../lib/siteConfig';

const quickLinks = [
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-espresso-dark text-cream/80">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ember text-espresso-dark">
              <Coffee size={18} />
            </span>
            <span className="font-display text-lg font-semibold text-cream">Tea &amp; Snacks Spot</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-cream/60">{siteConfig.shortDescription}</p>
          <div className="mt-5 flex gap-3">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-ember hover:text-espresso-dark"
            >
              <Camera size={16} />
            </a>
            <a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-ember hover:text-espresso-dark"
            >
              <Globe2 size={16} />
            </a>
            <a
              href={siteConfig.socials.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-ember hover:text-espresso-dark"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-base font-semibold text-cream">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream/60 transition-colors hover:text-ember">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-base font-semibold text-cream">Visit Us</h3>
          <ul className="space-y-3 text-sm text-cream/60">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-ember" />
              <span>
                {siteConfig.address.line1}, {siteConfig.address.line2}
                <br />
                {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.pin}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="shrink-0 text-ember" />
              <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-ember">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-ember" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-ember">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-base font-semibold text-cream">Business Hours</h3>
          <ul className="space-y-2.5 text-sm text-cream/60">
            {siteConfig.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-cream/80">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Tea &amp; Snacks Spot. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-ember">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-ember">
              Terms
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

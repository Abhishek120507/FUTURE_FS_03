import { useRef, useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import type { MenuItem } from '../../types';
import SkeletonImage from '../common/SkeletonImage';
import RatingStars from '../common/RatingStars';
import Badge from '../common/Badge';
import { buildWhatsAppOrderLink } from '../../lib/siteConfig';

export default function MenuItemCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -6, ry: px * 6 });
  }

  function resetTilt() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className="group relative flex flex-col overflow-hidden rounded-[var(--radius-cafe)] bg-white/60 shadow-md shadow-espresso/5 ring-1 ring-espresso/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-espresso/15"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SkeletonImage
          src={item.image}
          alt={item.name}
          className="h-full w-full"
          imgClassName="transition-transform duration-500 ease-out group-hover:scale-110"
        />
        {item.tag && (
          <div className="absolute left-3 top-3">
            <Badge>{item.tag}</Badge>
          </div>
        )}
        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-espresso-dark/60 backdrop-blur-[1px]">
            <span className="rounded-full bg-cream px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-espresso">
              Sold out
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-espresso">{item.name}</h3>
          <span className="shrink-0 font-display text-lg font-semibold text-ember-dark">₹{item.price}</span>
        </div>
        <p className="text-sm leading-relaxed text-espresso/65">{item.description}</p>
        <div className="mt-1 flex items-center justify-between">
          <RatingStars rating={item.rating} />
        </div>

        <a
          href={item.available ? buildWhatsAppOrderLink(item.name, item.price) : undefined}
          target="_blank"
          rel="noreferrer"
          aria-disabled={!item.available}
          className={`mt-3 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
            item.available
              ? 'bg-[#25D366] text-white hover:brightness-95 active:scale-[0.98]'
              : 'pointer-events-none bg-espresso/10 text-espresso/40'
          }`}
        >
          <MessageCircle size={16} fill={item.available ? 'white' : 'none'} />
          Order on WhatsApp
        </a>
      </div>
    </motion.div>
  );
}

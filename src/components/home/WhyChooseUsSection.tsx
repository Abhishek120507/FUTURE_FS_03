import { motion } from 'framer-motion';
import { Leaf, IndianRupee, Timer, Users, ShieldCheck, Award, type LucideIcon } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { whyChooseUs } from '../../data/whyChooseUsData';

const icons: Record<string, LucideIcon> = { Leaf, IndianRupee, Timer, Users, ShieldCheck, Award };

export default function WhyChooseUsSection() {
  return (
    <section className="relative bg-cream py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Why Us" title="Made with care, served with pride" />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((card, i) => {
            const Icon = icons[card.icon];
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[var(--radius-cafe)] bg-white/70 p-7 ring-1 ring-espresso/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-espresso/10"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-ember/10 transition-transform duration-500 group-hover:scale-125" />
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-espresso text-ember transition-colors duration-300 group-hover:bg-ember group-hover:text-espresso-dark">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <h3 className="relative mt-5 font-display text-xl font-semibold text-espresso">{card.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-espresso/65">{card.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

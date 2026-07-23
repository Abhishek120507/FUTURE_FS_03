import { motion } from 'framer-motion';
import PageHero from '../components/common/PageHero';
import Container from '../components/common/Container';
import SkeletonImage from '../components/common/SkeletonImage';
import SectionHeading from '../components/common/SectionHeading';
import { SectionDivider } from '../components/common/SteamMotif';
import { whyChooseUs } from '../data/whyChooseUsData';
import { Leaf, IndianRupee, Timer, Users, ShieldCheck, Award, type LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = { Leaf, IndianRupee, Timer, Users, ShieldCheck, Award };

const milestones = [
  { year: '1994', text: 'Started as a single kettle and a pushcart in Hormavu.' },
  { year: '2003', text: 'Opened the first proper counter with seating for regulars.' },
  { year: '2016', text: 'The next generation joined and widened the snacks menu.' },
  { year: '2024', text: 'Brought ordering online, one WhatsApp message at a time.' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Three generations, one recipe book"
        subtitle="How a single kettle in Hormavu grew into Bengaluru's favourite neighbourhood tea counter."
      />

      <section className="relative bg-cream py-24 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.25em] text-coffee">
              How It Started
            </span>
            <h2 className="text-balance font-display text-3xl font-semibold leading-[1.15] text-espresso sm:text-4xl">
              A borrowed pushcart, a family recipe, and a lot of regulars
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-espresso/70">
              <p>
                Tea &amp; Snacks Spot began in 1994, when our founder started brewing masala tea from a
                borrowed pushcart in Hormavu. The recipe came from his mother's kitchen —
                Assam leaves, hand-crushed ginger, and cardamom simmered slow, never rushed.
              </p>
              <p>
                Word travelled fast among office workers and students, and within a decade the pushcart
                had grown into a proper counter with stools, a snack case, and a second kettle. Today,
                the same family still runs the shop — mixing the tea blends by hand every single morning,
                exactly as it was done thirty years ago.
              </p>
              <p>
                What hasn't changed is the promise behind every cup: fresh ingredients, fair prices, and
                a seat at the counter for anyone who walks in.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[4/5] overflow-hidden rounded-[var(--radius-cafe)] shadow-2xl shadow-espresso/20"
          >
            <SkeletonImage
              src="https://loremflickr.com/800/1000/tea-shop-owner,brewing/all?lock=302"
              alt="The founder brewing tea at the counter"
              className="h-full w-full"
            />
          </motion.div>
        </Container>
      </section>

      <section className="relative bg-beige py-24 sm:py-28">
        <SectionDivider flip tone="cream" />
        <Container>
          <SectionHeading eyebrow="Timeline" title="Three decades at the counter" />
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-coffee-light/30 sm:left-1/2 sm:-translate-x-1/2" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start gap-5 sm:w-1/2 ${
                    i % 2 === 0 ? 'sm:ml-0 sm:pr-10' : 'sm:ml-auto sm:pl-10 sm:text-left'
                  }`}
                >
                  <span className="absolute left-0 top-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-espresso text-xs font-bold text-ember ring-4 ring-beige sm:static sm:mt-0">
                    <span className="hidden sm:inline" />
                  </span>
                  <div className="pl-11 sm:pl-0">
                    <p className="font-display text-xl font-semibold text-ember-dark">{m.year}</p>
                    <p className="mt-1 text-sm leading-relaxed text-espresso/70">{m.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="relative bg-cream py-24 sm:py-28">
        <Container>
          <SectionHeading eyebrow="What Guides Us" title="The promise behind every order" />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((card) => {
              const Icon = icons[card.icon];
              return (
                <div
                  key={card.id}
                  className="flex items-start gap-4 rounded-[var(--radius-cafe)] bg-white/70 p-6 ring-1 ring-espresso/5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-ember">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-espresso">{card.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-espresso/65">{card.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}

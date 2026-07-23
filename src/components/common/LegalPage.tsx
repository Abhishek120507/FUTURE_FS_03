import type { ReactNode } from 'react';
import PageHero from './PageHero';
import Container from './Container';

export default function LegalPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} />
      <section className="bg-cream py-20">
        <Container className="prose prose-sm mx-auto max-w-2xl text-espresso/75">
          <div className="space-y-6 text-sm leading-relaxed">{children}</div>
        </Container>
      </section>
    </>
  );
}

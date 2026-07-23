import Hero from '../components/home/Hero';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import AboutTeaserSection from '../components/home/AboutTeaserSection';
import MenuPreviewSection from '../components/home/MenuPreviewSection';
import TestimonialsPreviewSection from '../components/home/TestimonialsPreviewSection';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUsSection />
      <AboutTeaserSection />
      <MenuPreviewSection />
      <TestimonialsPreviewSection />
      <CTASection />
    </>
  );
}

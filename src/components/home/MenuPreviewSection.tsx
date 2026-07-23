import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';
import MenuItemCard from '../menu/MenuItemCard';
import { menuItems } from '../../data/menuData';
import { SectionDivider } from '../common/SteamMotif';

export default function MenuPreviewSection() {
  const featured = menuItems.filter((i) => i.tag === 'Bestseller').concat(
    menuItems.filter((i) => i.tag === 'Chef’s Pick')
  );

  return (
    <section className="relative bg-beige py-24 sm:py-28">
      <SectionDivider flip tone="cream" />
      <Container>
        <SectionHeading eyebrow="From the Counter" title="Crowd favourites, made fresh daily" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.slice(0, 4).map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link to="/menu">
            <Button variant="secondary" icon={<ArrowRight size={16} />}>
              See Full Menu
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}

import FinalCTA from '../FinalCTA';
import HowItStarts from '../HowItStarts';
import BrandContent from './BrandContent';
import Hero from './Hero';
import HomeFAQ from './HomeFAQ';
import ServicesCompact from './ServicesCompact';
import WhoWeAre from './WhoWeAre';

/**
 * The home page (spec section 8). Surfaces alternate: ink hero, ivory services, sand content, ink "How it starts",
 * ivory "Who we are", sand FAQ, ivory final CTA, then the ink footer. Each fact appears once. No framer-motion:
 * the hero uses CSS entrances and everything below the fold uses the shared reveal system.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesCompact />
      <BrandContent />
      {/* No button here: the final CTA follows two sections later. */}
      <HowItStarts button={false} />
      <WhoWeAre />
      <HomeFAQ />
      <FinalCTA />
    </>
  );
}

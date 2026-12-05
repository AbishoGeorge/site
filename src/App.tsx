import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExampleAccount from './components/ExampleAccount';
import WhatYouGet from './components/WhatYouGet';
import HowWeWork from './components/HowWeWork';
import Beliefs from './components/Beliefs';
import FAQ from './components/FAQ';
import Contact from './components/contact/Contact';
import Footer from './components/Footer';
import { useOldLinks } from './legacyLinks';

/** The whole site: one page, one message and one action ("Talk to us", which leads to the contact section). */
export default function App() {
  useOldLinks();
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <ExampleAccount />
        <WhatYouGet />
        <HowWeWork />
        <Beliefs />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

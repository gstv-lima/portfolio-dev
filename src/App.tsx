import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { ParticlesBackground } from '@/components/ParticlesBackground';
import { ScrollProgress } from '@/components/ScrollProgress';
import { useLocale } from '@/i18n/locale';
import { nav } from '@/i18n/ui';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Education } from '@/sections/Education';
import { Experience } from '@/sections/Experience';
import { Hero } from '@/sections/Hero';
import { HowIWork } from '@/sections/HowIWork';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';

export default function App() {
  const { t } = useLocale();

  return (
    <>
      <ParticlesBackground />

      <a
        href="#sobre"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:border focus:border-accent/40 focus:bg-base-900 focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        {t(nav.skipToContent)}
      </a>

      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <HowIWork />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

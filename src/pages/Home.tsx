import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import PostsWidget from '@/components/PostsWidget';
import MobileQuickNav from '@/components/MobileQuickNav';

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Skills />
      <Experience />
      <Education />
      <Contact />
      <Footer />
      <PostsWidget />
      <MobileQuickNav />
    </main>
  );
}

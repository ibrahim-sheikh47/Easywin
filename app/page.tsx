import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MobileScreens from '@/components/MobileScreens';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Easywin - Pakistan\'s #1 Lucky Draw App',
  description: 'Join thousands of lucky winners and participate in daily draws with exciting prizes. Your chance to win is just one tap away.',
};

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
      <MobileScreens />
      <HowItWorks />
      <Features />
      <Testimonials />
      <Footer />
    </main>
  );
}

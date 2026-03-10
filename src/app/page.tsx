import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import DetailsSection from '@/components/DetailsSection';
import MenuSection from '@/components/MenuSection';
import ReviewsSection from '@/components/ReviewsSection';
import PopularTimesSection from '@/components/PopularTimesSection';
import GallerySection from '@/components/GallerySection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DetailsSection />
      <MenuSection />
      <ReviewsSection />
      <PopularTimesSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </main>
  );
}

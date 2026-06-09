import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import LatestRelease from '@/components/LatestRelease'
import AboutSection from '@/components/AboutSection'
import MusicCatalog from '@/components/MusicCatalog'
import BehindTheSongs from '@/components/BehindTheSongs'
import VisualGallery from '@/components/VisualGallery'
import VideosSection from '@/components/VideosSection'
import UpcomingShows from '@/components/UpcomingShows'
import StayClose from '@/components/StayClose'
import Footer from '@/components/Footer'
import MusicPlayer from '@/components/MusicPlayer'

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <LatestRelease />
      <AboutSection />
      <MusicCatalog />

      {/* Behind The Songs + Visual Gallery */}
      <section style={{ background: '#F0E8D4', padding: '80px 0' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        }}>
          <BehindTheSongs />
          <VisualGallery />
        </div>
      </section>

      {/* Videos + Upcoming Shows */}
      <section style={{ background: '#0D0B09', padding: '80px 0' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        }}>
          <VideosSection />
          <UpcomingShows />
        </div>
      </section>

      <StayClose />
      <Footer />
      <MusicPlayer />
    </>
  )
}

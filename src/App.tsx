import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutContactPage } from './pages/AboutContactPage';
import { RouterProvider, useRouter } from './utils/router';

function AppShell() {
  const { route } = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4ED] text-[#242824]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:bg-[#B99A63] focus:text-[#142B23] focus:font-semibold focus:rounded-[3px]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {route === '/' && <HomePage />}
        {route === '/services' && <ServicesPage />}
        {route === '/our-work' && <GalleryPage />}
        {route === '/about-contact' && <AboutContactPage />}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </MotionConfig>
  );
}

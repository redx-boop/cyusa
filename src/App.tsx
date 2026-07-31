import { AnimatePresence, MotionConfig } from "framer-motion";
import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/layout/BackToTop";
import CommandPalette from "./components/layout/CommandPalette";
import LoadingScreen from "./components/effects/LoadingScreen";
import ScrollProgress from "./components/effects/ScrollProgress";
import CursorGlow from "./components/effects/CursorGlow";
import Particles from "./components/effects/Particles";
import AmbientBackground from "./components/effects/AmbientBackground";
import Home from "./pages/Home";

const Blog = lazy(() => import("./pages/Blog"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-emerald-400" />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <AnimatePresence>{loading && <LoadingScreen onComplete={() => setLoading(false)} />}</AnimatePresence>

      <AmbientBackground />
      <Particles />
      <CursorGlow />
      <ScrollProgress />

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />

      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/blog"
            element={
              <Suspense fallback={<PageLoader />}>
                <Blog />
              </Suspense>
            }
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}

import React, { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import { SHOWREEL_ITEMS, WORKS } from "./data/works";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Intro from "./components/Intro";
import PlayerModal from "./components/PlayerModal";
import ShowreelModal from "./components/ShowreelModal";
import {
  ScrollTimelineBar,
  AskShutterflixWidget,
  MobileStickyBar,
} from "./components/FloatingWidgets";
import HomePage from "./pages/HomePage";
import SheetsPage from "./pages/SheetsPage";
import DirectorPage from "./pages/DirectorPage";
import NotFoundPage from "./pages/NotFoundPage";

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function SheetsRoute({ onSelectWork, modalOpen }) {
  const { pathname } = useLocation();
  const activeIndex =
    pathname === "/events" ? 1 : pathname === "/edits" ? 2 : 0;
  return (
    <PageTransition>
      <SheetsPage
        activeIndex={activeIndex}
        onSelectWork={onSelectWork}
        modalOpen={modalOpen}
      />
    </PageTransition>
  );
}

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const lenisRef = useRef(null);
  const handledDeepLinkRef = useRef(null);
  const [modalState, setModalState] = useState(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [introStage, setIntroStage] = useState("playing"); // "playing" | "revealing" | "done"

  const isSiteMounted = introStage === "revealing" || introStage === "done";
  const isSiteEntered = introStage === "done";
  const anyModalOpen = Boolean(modalState) || showreelOpen;

  // Pause Lenis scroll while modal player is open so wheel events never fight playback
  useEffect(() => {
    if (!lenisRef.current) return;
    if (anyModalOpen) lenisRef.current.stop();
    else lenisRef.current.start();
  }, [anyModalOpen]);

  // Lenis smooth scroll across every page once intro completes
  useEffect(() => {
    if (!isSiteEntered) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [isSiteEntered]);

  useEffect(() => {
    if (!isSiteEntered) return;
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      let attempts = 0;
      let timerId = 0;

      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (!el) return false;
        if (lenisRef.current) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(el, { offset: -64, duration: 0.7 });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY - 64;
          window.scrollTo({ top, behavior: "smooth" });
        }
        return true;
      };

      const tryScroll = () => {
        if (scrollToTarget()) {
          // Re-align once PageTransition finishes settling (~450ms) so mobile layout height never falls short
          window.setTimeout(() => {
            const el = document.getElementById(targetId);
            if (!el) return;
            const rectTop = el.getBoundingClientRect().top;
            if (Math.abs(rectTop - 64) > 30) {
              scrollToTarget();
            }
          }, 480);
          return;
        }
        attempts += 1;
        if (attempts < 30) {
          timerId = window.setTimeout(tryScroll, 50);
        }
      };

      timerId = window.setTimeout(tryScroll, 60);
      return () => window.clearTimeout(timerId);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.resize();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return undefined;
  }, [location.pathname, location.hash, isSiteEntered]);

  const handleSelectWork = (item, list, originRect) => {
    setModalState({ item, list: list || [item], originRect: originRect || null });
  };

  // Support direct deep links like /commercial?play=comm-02 or /?play=showreel-sangeet
  useEffect(() => {
    if (!isSiteEntered) return;
    const params = new URLSearchParams(location.search);
    const playId = params.get("play");
    if (!playId) {
      handledDeepLinkRef.current = null;
      return;
    }
    const key = `${location.pathname}:${playId}`;
    if (handledDeepLinkRef.current === key) return;

    const showreelMatch = SHOWREEL_ITEMS.find((x) => x.id === playId);
    if (showreelMatch) {
      handledDeepLinkRef.current = key;
      handleSelectWork(showreelMatch, SHOWREEL_ITEMS, null);
      return;
    }

    const workMatch = WORKS.find((x) => x.id === playId);
    if (workMatch) {
      handledDeepLinkRef.current = key;
      const list = WORKS.filter((x) => x.category === workMatch.category);
      handleSelectWork(workMatch, list, null);
    }
  }, [location.pathname, location.search, isSiteEntered]);

  const handleCloseModal = () => {
    setModalState(null);
    if (new URLSearchParams(location.search).has("play")) {
      navigate(location.pathname, { replace: true });
    }
  };

  const sheetRoutes = ["/commercial", "/events", "/edits"];
  const routeKey = sheetRoutes.includes(location.pathname)
    ? "/sheets"
    : location.pathname;

  // Ensure opening/reloading without deep-link (?play=) or hash (#contact) always lands on Homepage
  const handleRevealSite = () => {
    if (!location.search && !location.hash && location.pathname !== "/") {
      navigate("/", { replace: true });
    }
    setIntroStage("revealing");
  };

  return (
    <div className="relative min-h-screen bg-[#140d0a] text-[#d9c3b0]">
      {!isSiteEntered && (
        <Intro
          onRevealSite={handleRevealSite}
          onComplete={() => setIntroStage("done")}
        />
      )}

      {isSiteMounted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <ScrollTimelineBar />

          {!anyModalOpen && (
            <div
              className="film-grain pointer-events-none fixed inset-0 z-[75] opacity-[0.06]"
              aria-hidden="true"
            />
          )}

          <Navbar />

          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={routeKey}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomePage onOpenShowreel={() => setShowreelOpen(true)} />
                  </PageTransition>
                }
              />
              <Route
                path="/commercial"
                element={
                  <SheetsRoute
                    onSelectWork={handleSelectWork}
                    modalOpen={anyModalOpen}
                  />
                }
              />
              <Route
                path="/events"
                element={
                  <SheetsRoute
                    onSelectWork={handleSelectWork}
                    modalOpen={anyModalOpen}
                  />
                }
              />
              <Route path="/model-shoots" element={<Navigate to="/events" replace />} />
              <Route
                path="/edits"
                element={
                  <SheetsRoute
                    onSelectWork={handleSelectWork}
                    modalOpen={anyModalOpen}
                  />
                }
              />
              <Route
                path="/director"
                element={
                  <PageTransition>
                    <DirectorPage
                      onSelectWork={handleSelectWork}
                      modalOpen={anyModalOpen}
                    />
                  </PageTransition>
                }
              />
              <Route
                path="*"
                element={
                  <PageTransition>
                    <NotFoundPage />
                  </PageTransition>
                }
              />
            </Routes>
          </AnimatePresence>

          <Footer />

          <AskShutterflixWidget />
          <MobileStickyBar />

          <ShowreelModal
            open={showreelOpen}
            onClose={() => setShowreelOpen(false)}
            onSelectReel={(reel, list, originRect) => {
              setShowreelOpen(false);
              handleSelectWork(reel, list, originRect);
            }}
          />

          <PlayerModal
            modalState={modalState}
            onSelectItem={handleSelectWork}
            onClose={handleCloseModal}
          />
        </motion.div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

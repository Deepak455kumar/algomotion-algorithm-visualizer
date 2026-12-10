import React, { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { SortingLabView } from './components/SortingLabView.jsx';
import { HomeView } from './components/HomeView.jsx';
import { LearnView } from './components/LearnView.jsx';
import { AboutView } from './components/AboutView.jsx';
import { useSortingLab } from './hooks/usePlayback.js';
import { generateRandomArray, INITIAL_SHOWCASE_ARRAY } from './utils/arrayInput.js';

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [activeView, setActiveView] = useState('sorting');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion);

  const sortingLab = useSortingLab('bubble', INITIAL_SHOWCASE_ARRAY);
  const { pause, selectAlgorithm, updateArray } = sortingLab;

  // Listen to OS-level reduced-motion changes
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (event) => setReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const handleSelectView = useCallback(
    (nextView) => {
      if (nextView !== 'sorting') {
        pause();
      }
      setActiveView(nextView);
    },
    [pause]
  );

  const handleSelectAlgorithmAndOpenLab = useCallback(
    (algoId) => {
      selectAlgorithm(algoId);
      setActiveView('sorting');
      setMobileNavOpen(false);
    },
    [selectAlgorithm]
  );

  const handleGenerateRandomArray = useCallback(
    (size) => {
      const freshArray = generateRandomArray(size);
      updateArray(freshArray);
    },
    [updateArray]
  );

  const handleApplyCustomArray = useCallback(
    (values) => {
      updateArray(values);
    },
    [updateArray]
  );

  const handleOpenLearnForCurrent = useCallback(() => {
    pause();
    setActiveView('learn');
  }, [pause]);

  const shellClasses = [
    'algomotion-app',
    highContrast ? 'theme-high-contrast' : '',
    reducedMotion ? 'motion-reduced' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={shellClasses} data-testid="algomotion-root">
      {/* Decorative Ambient Background Waves matching Approved Reference */}
      <div className="ambient-bg-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="ambient-wave-svg">
          <defs>
            <linearGradient id="bg-ribbon-1" x1="0%" y1="0%" x2="100%" y2="40%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.24" />
              <stop offset="50%" stopColor="#F472B6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FB923C" stopOpacity="0.20" />
            </linearGradient>
            <linearGradient id="bg-ribbon-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#E879F9" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.22" />
            </linearGradient>
          </defs>
          <path
            d="M420,0 C640,120 790,-20 1050,90 C1230,165 1350,60 1440,25 L1440,0 Z"
            fill="url(#bg-ribbon-1)"
          />
          <path
            d="M580,140 C820,40 980,210 1260,95 C1340,60 1400,85 1440,110 L1440,0 L580,0 Z"
            fill="url(#bg-ribbon-2)"
          />
        </svg>
      </div>

      <Header
        onSelectAlgorithmFromSearch={handleSelectAlgorithmAndOpenLab}
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
        mobileNavOpen={mobileNavOpen}
        highContrast={highContrast}
        onToggleHighContrast={() => setHighContrast((prev) => !prev)}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        onNavigateHome={() => handleSelectView('home')}
      />

      <div className="app-body-layout">
        <Sidebar
          activeView={activeView}
          onSelectView={handleSelectView}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <main className="app-main-workspace" id="main-content">
          {activeView === 'sorting' && (
            <SortingLabView
              sortingLab={sortingLab}
              onGenerateRandomArray={handleGenerateRandomArray}
              onApplyCustomArray={handleApplyCustomArray}
              onOpenLearnForCurrent={handleOpenLearnForCurrent}
            />
          )}

          {activeView === 'home' && (
            <HomeView
              onLaunchSortingLab={handleSelectAlgorithmAndOpenLab}
              onOpenLearn={() => handleSelectView('learn')}
            />
          )}

          {activeView === 'learn' && (
            <LearnView onVisualizeAlgorithm={handleSelectAlgorithmAndOpenLab} />
          )}

          {activeView === 'about' && <AboutView />}
        </main>
      </div>
    </div>
  );
}

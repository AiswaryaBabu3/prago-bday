import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import LockScreen from './components/LockScreen';
import HeroBanner from './components/HeroBanner';
import WrappedSection from './components/WrappedSection';
import JourneyCounter from './components/JourneyCounter';
import QuizGame from './components/QuizGame';
import BirthdayLetter from './components/BirthdayLetter';
import GiftVault from './components/GiftVault';
import Footer from './components/Footer';
import LoveRibbon from './components/LoveRibbon';
import MusicPlayer from './components/MusicPlayer';
import HeartTapEffect from './components/HeartTapEffect';
import ScrollProgress from './components/ScrollProgress';
import ScrollReveal from './components/ScrollReveal';
import WelcomePopup from './components/WelcomePopup';
import MissionChecklist from './components/MissionChecklist';
import { MissionProvider } from './context/MissionContext';
import { musicPlayer } from './utils/musicPlayer';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);

  const handleUnlock = () => {
    setIsUnlocked(true);
    setShowWelcome(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleRelock = () => {
    musicPlayer.pause();
    setIsUnlocked(false);
    setShowWelcome(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <MissionProvider>
        <div className="relative min-h-dvh w-full overflow-x-clip bg-[#090612] text-violet-50">
        <AmbientBackground />
        <HeartTapEffect />

        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <LockScreen key="lock" onUnlock={handleUnlock} />
          ) : (
            <motion.main
              key="experience"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <HeroBanner onRelock={handleRelock} />
              <ScrollProgress />
              <LoveRibbon />
              <ScrollReveal>
                <JourneyCounter />
              </ScrollReveal>
              <LoveRibbon reverse />
              <ScrollReveal>
                <WrappedSection />
              </ScrollReveal>
              <LoveRibbon reverse />
              <ScrollReveal>
                <QuizGame />
              </ScrollReveal>
              <LoveRibbon />
              <ScrollReveal>
                <BirthdayLetter />
              </ScrollReveal>
              <LoveRibbon reverse />
              <ScrollReveal>
                <GiftVault />
              </ScrollReveal>
              <ScrollReveal>
                <Footer />
              </ScrollReveal>
            </motion.main>
          )}
        </AnimatePresence>

        <WelcomePopup isOpen={showWelcome} onClose={() => setShowWelcome(false)} />
        <MissionChecklist visible={isUnlocked} />
        <MusicPlayer visible={isUnlocked} />
      </div>
      </MissionProvider>
    </MotionConfig>
  );
}

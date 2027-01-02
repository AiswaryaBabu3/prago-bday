import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { fireMiniPop } from '../utils/confetti';

export const MISSIONS = [
  { id: 'light_candles', label: 'Light the birthday candles', targetId: 'cake' },
  { id: 'make_wish', label: 'Make a wish', targetId: 'cake' },
  { id: 'send_hugs', label: 'Send 15 virtual hugs', targetId: 'couple' },
  { id: 'explore_memories', label: 'Explore all 4 memories', targetId: 'wrapped' },
  { id: 'complete_quiz', label: 'Complete the quiz', targetId: 'quiz' },
  { id: 'open_letter', label: 'Open my letter', targetId: 'letter' },
  { id: 'listen_voice', label: 'Listen to my voice 💌', targetId: 'letter' },
  { id: 'unlock_gift', label: 'Unlock your gift', targetId: 'vault' },
];

const PREREQUISITE_IDS = MISSIONS.filter((m) => m.id !== 'unlock_gift').map((m) => m.id);

const MissionContext = createContext(null);

export function MissionProvider({ children }) {
  const [completedMap, setCompletedMap] = useState({});
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);

  const completeMission = useCallback((id) => {
    setCompletedMap((prev) => {
      if (prev[id]) return prev;
      fireMiniPop();
      return { ...prev, [id]: true };
    });
  }, []);

  const resetMissions = useCallback(() => {
    setCompletedMap({});
  }, []);

  const value = useMemo(() => {
    const completedCount = MISSIONS.filter((m) => completedMap[m.id]).length;
    const totalCount = MISSIONS.length;
    const canUnlockGift = PREREQUISITE_IDS.every((id) => Boolean(completedMap[id]));
    const allCompleted = completedCount === totalCount;

    return {
      missions: MISSIONS,
      completedMap,
      completedCount,
      totalCount,
      canUnlockGift,
      allCompleted,
      isChecklistOpen,
      setIsChecklistOpen,
      completeMission,
      resetMissions,
    };
  }, [completedMap, isChecklistOpen, completeMission, resetMissions]);

  return <MissionContext.Provider value={value}>{children}</MissionContext.Provider>;
}

export function useMissions() {
  const ctx = useContext(MissionContext);
  if (!ctx) {
    throw new Error('useMissions must be used inside MissionProvider');
  }
  return ctx;
}

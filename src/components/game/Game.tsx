import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Level } from '@/types/game';
import { levels as initialLevels } from '@/data/levels';
import { TitleScreen } from './TitleScreen';
import { CharacterSelect } from './CharacterSelect';
import { WelcomeAnimation } from './WelcomeAnimation';
import { LevelSelect } from './LevelSelect';
import { GameCanvas } from './GameCanvas';
import { LivesNotificationModal } from './LivesNotificationModal';

export const Game: React.FC = () => {
  const [showTitle, setShowTitle] = useState(true);
  const [showCharacterSelect, setShowCharacterSelect] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<'cat' | 'dog' | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);
  const [levels, setLevels] = useState<Level[]>(initialLevels);

  const [currentLevelIndex, setCurrentLevelIndex] = useState<number | null>(null);
  const [showLevelSelect, setShowLevelSelect] = useState(false);

  const handleStart = () => {
    setShowTitle(false);
    setShowCharacterSelect(true);
  };

  const handleExitToTitle = () => {
    setShowCharacterSelect(false);
    setShowLevelSelect(false);
    setShowWelcome(false);
    setCurrentLevelIndex(null);
    setShowTitle(true);
  };

  const handleExitToCharacterSelect = () => {
    setShowLevelSelect(false);
    setShowWelcome(false);
    setCurrentLevelIndex(null);
    setShowCharacterSelect(true);
  };

  const handleSelectCharacter = (character: 'cat' | 'dog') => {
    setSelectedCharacter(character);
    setShowCharacterSelect(false);
    // Always show welcome animation on first play each session
    setShowWelcome(true);
  };

  const handleWelcomeComplete = () => {
    setShowWelcome(false);
    setShowLevelSelect(true);
  };

  const [showLivesNotification, setShowLivesNotification] = useState(false);

  const handleSelectLevel = (levelIndex: number) => {
    setCurrentLevelIndex(levelIndex);
    setShowLivesNotification(true);
    setShowLevelSelect(false);
  };

  const handleLivesNotificationContinue = () => {
    setShowLivesNotification(false);
  };

  const handleLevelComplete = () => {
    if (currentLevelIndex === null) return;

    const nextLevelIndex = currentLevelIndex + 1;

    // Mark current level as completed and unlock next level
    setLevels(prevLevels => {
      const updatedLevels = prevLevels.map((level, index) => {
        if (index === currentLevelIndex) {
          return { ...level, completed: true, stars: 3 }; // Award 3 stars for completion
        }
        return level;
      });

      // Unlock next level if it exists
      if (nextLevelIndex < updatedLevels.length) {
        updatedLevels[nextLevelIndex] = { 
          ...updatedLevels[nextLevelIndex], 
          unlocked: true 
        };
      }

      // Check if all non-final levels are completed to unlock final level
      const allLevelsExceptFinal = updatedLevels.slice(0, -1); // All levels except final
      const allCompleted = allLevelsExceptFinal.every(level => level.completed);
      
      if (allCompleted) {
        const finalLevelIndex = updatedLevels.findIndex(level => level.id === 'level-final');
        if (finalLevelIndex !== -1) {
          updatedLevels[finalLevelIndex] = {
            ...updatedLevels[finalLevelIndex],
            unlocked: true
          };
        }
      }

      return updatedLevels;
    });

    // Move to next level or return to hub if it was the last level
    if (nextLevelIndex < initialLevels.length) {
      setCurrentLevelIndex(nextLevelIndex);
      setShowLivesNotification(true);
    } else {
      setShowLevelSelect(true);
      setCurrentLevelIndex(null);
    }
  };

  const handleReturnToHub = () => {
    setShowLevelSelect(true);
    setCurrentLevelIndex(null);
  };

  if (showTitle) {
    return <TitleScreen onStart={handleStart} />;
  }

  if (showCharacterSelect) {
    return <CharacterSelect onSelectCharacter={handleSelectCharacter} onExit={handleExitToTitle} />;
  }

  if (showWelcome) {
    return <WelcomeAnimation onComplete={handleWelcomeComplete} />;
  }

  if (showLevelSelect) {
    return <LevelSelect levels={levels} onSelectLevel={handleSelectLevel} onExit={handleExitToCharacterSelect} />;
  }

  if (currentLevelIndex === null) {
    return <LevelSelect levels={levels} onSelectLevel={handleSelectLevel} onExit={handleExitToCharacterSelect} />;
  }

  const currentLevel = levels[currentLevelIndex];
  const isLastLevel = currentLevelIndex === levels.length - 1;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#2D2D34]">
      <div className="rounded-3xl border-4 border-[#6B4C6F] shadow-2xl overflow-hidden">
        <GameCanvas
          level={currentLevel}
          onLevelComplete={handleLevelComplete}
          onReturnToHub={handleReturnToHub}
          isLastLevel={isLastLevel}
          character={selectedCharacter || 'cat'}
          currentLevelIndex={currentLevelIndex}
        />
      </div>
      <AnimatePresence>
        {showLivesNotification && (
          <LivesNotificationModal
            onContinue={handleLivesNotificationContinue}
            levelNumber={currentLevelIndex + 1}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

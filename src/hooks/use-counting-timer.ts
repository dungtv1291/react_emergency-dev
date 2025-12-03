import React from 'react';

interface UseCountingTimerProps {
  initialTime: number;
  onExpire?: () => void;
}

export const useCountingTimer = ({
  initialTime,
  onExpire
}: UseCountingTimerProps) => {
  const [timeRemaining, setTimeRemaining] = React.useState(initialTime);
  const [isTimeRunning, setIsTimeRunning] = React.useState(false);
  const timerRef = React.useRef<NodeJS.Timeout | null>(null);
  const startTimer = () => {
    setIsTimeRunning(true);
    timerRef.current = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 1);
    }, 1000);
  };

  const stopTimer = () => {
    setIsTimeRunning(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  const resetTimer = () => {
    setTimeRemaining(initialTime);
    stopTimer();
    startTimer();
  };

  const formatTime = () => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  React.useEffect(() => {
    if (isTimeRunning && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            stopTimer();
            onExpire?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isTimeRunning, timeRemaining, onExpire]);

  return {
    timeRemaining,
    isTimeRunning,
    startTimer,
    stopTimer,
    resetTimer,
    formatTime
  };
};

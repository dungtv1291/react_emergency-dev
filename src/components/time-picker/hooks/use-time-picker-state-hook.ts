import React from 'react';

interface UseTimePickerStateProps {
  value?: string | null;
  onChange?: (value: string) => void;
}

export const useTimePickerStateHook = ({
  value,
  onChange
}: UseTimePickerStateProps) => {
  const [period, hour, minute] = value
    ? value.split(/[\s:]/)
    : ['오전', null, null]; // "AM 10:00" -> ["AM", "10", "00"]

  const [periodState, setPeriodState] = React.useState(period || '오전');
  const [hourState, setHourState] = React.useState(hour ? Number(hour) : null);
  const [minuteState, setMinuteState] = React.useState(
    minute ? Number(minute) : null
  );
  const updateTime = (type: 'period' | 'hour' | 'minute', newValue: string) => {
    if (type === 'period') setPeriodState(newValue);
    if (type === 'hour') {
      const clampedHour = Math.max(1, Math.min(Number(newValue), 12));
      setHourState(clampedHour);
    }
    if (type === 'minute') {
      const clampedMinute = Math.max(0, Math.min(Number(newValue), 59));
      setMinuteState(clampedMinute);
    }

    if (typeof hourState !== 'number' || typeof minuteState !== 'number')
      return;

    onChange?.(
      `${periodState}:${hourState !== null ? String(hourState).padStart(2, '0') : '--'}:${minuteState !== null ? String(minuteState).padStart(2, '0') : '--'}`
    );
  };

  React.useEffect(() => {
    if (typeof hourState !== 'number' || typeof minuteState !== 'number')
      return;
    onChange?.(
      `${periodState}:${hourState !== null ? String(hourState).padStart(2, '0') : '--'}:${minuteState !== null ? String(minuteState).padStart(2, '0') : '--'}`
    );
  }, [periodState, hourState, minuteState]);

  React.useEffect(() => {
    if (value) {
      const [newPeriod, newHour, newMinute] = value.split(/[\s:]/);
      setPeriodState(newPeriod);
      setHourState(Number(newHour));
      setMinuteState(Number(newMinute));
    } else {
      setPeriodState('오전');
      setHourState(null);
      setMinuteState(null);
    }
  }, [value]);

  return {
    periodState,
    hourState,
    minuteState,
    updateTime,
    setPeriodState,
    setHourState,
    setMinuteState
  };
};

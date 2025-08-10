import type { EventType } from '../types/event';

export const calcTotalForJudge = (
  ev: EventType,
  judge: string,
  participant: string
): number => {
  const sc = ev.scores?.[judge]?.[participant] || {};
  return Object.values(sc).reduce((a, b) => a + Number(b || 0), 0);
};

export const calcTotalAllJudges = (
  ev: EventType,
  participant: string
): number => {
  return ev.judges.reduce(
    (sum, j) => sum + calcTotalForJudge(ev, j, participant),
    0
  );
};

export const calcAvg = (ev: EventType, participant: string): string => {
  const totalWeight = Object.values(ev.judgeWeights || {}).reduce(
    (s, w) => s + w,
    0
  );
  if (totalWeight === 0) return '0.00';
  const weightedSum = ev.judges.reduce((sum, j) => {
    const t = calcTotalForJudge(ev, j, participant);
    const w = ev.judgeWeights?.[j] ?? 0;
    return sum + (t * w) / 100;
  }, 0);
  return weightedSum.toFixed(2);
};

export type EventType = {
  id: string;
  name: string;
  participants: string[];
  judges: string[];
  judgeWeights?: { [judge: string]: number };
  criteria: { name: string; max: number }[];
  scores?: { [judge: string]: { [participant: string]: { [criterion: string]: number } } };
  visibleToJudges?: boolean;
  resultsVisibleToJudges?: boolean;
  isTwoPhased?: boolean;
  phaseCategory?: 'Phase 1' | 'Phase 2' | '';
  phaseWeights?: { phase1: number; phase2: number };
  submittedJudges?: string[];
};

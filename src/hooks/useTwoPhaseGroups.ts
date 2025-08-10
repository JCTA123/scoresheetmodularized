import { useMemo } from 'react';
import { useEvents } from './useEvents';
import type { EventType } from '../types/events';

export function useTwoPhaseGroups() {
  const { events } = useEvents();

  const groups = useMemo(() => {
    const eventMap: { [baseName: string]: { phase1?: EventType; phase2?: EventType } } = {};
    events.forEach((ev) => {
      if (!ev.phaseCategory) return;
      const baseName = ev.name.replace(/\s*\(Phase [12]\)\s*/i, '').trim();
      if (!eventMap[baseName]) eventMap[baseName] = {};
      if (ev.phaseCategory === 'Phase 1') eventMap[baseName].phase1 = ev;
      if (ev.phaseCategory === 'Phase 2') eventMap[baseName].phase2 = ev;
    });

    return Object.keys(eventMap).map((k) => ({ baseName: k, ...eventMap[k] }));
  }, [events]);

  return { groups };
}

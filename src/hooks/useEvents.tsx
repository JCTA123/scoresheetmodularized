import React, { createContext, useContext, useEffect, useState } from 'react';
import type { EventType } from '../types/events';
import { firestore } from '../services/firestore';
import { doc, onSnapshot, setDoc, type DocumentSnapshot } from 'firebase/firestore';

// Simple events provider storing events under appConfig -> meta.events
type EventsContextType = {
  events: EventType[];
  setEvents: (ev: EventType[]) => void;
  updateEvent: (idx: number, ev: EventType) => void;
  createEvent: (ev: Partial<EventType>) => void;
};

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const EventsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEventsState] = useState<EventType[]>([]);

  useEffect(() => {
    const ref = doc(firestore, 'appConfig', 'meta');
    const unsub = onSnapshot(ref, (snap: DocumentSnapshot) => {
      const data = snap.data() as { events?: EventType[] } | undefined;
      setEventsState(data?.events || []);
    });
    return () => unsub();
  }, []);

  const setEvents = async (ev: EventType[]) => {
    await setDoc(doc(firestore, 'appConfig', 'meta'), { events: ev }, { merge: true });
    setEventsState(ev);
  };

  const updateEvent = (idx: number, ev: EventType) => {
    const copy = [...events];
    copy[idx] = ev;
    setEvents(copy);
  };

  const createEvent = (ev: Partial<EventType>) => {
    const newEv: EventType = {
      id: Date.now().toString(),
      name: ev.name || 'New Event',
      participants: ev.participants || [],
      judges: ev.judges || [],
      criteria: ev.criteria || [{ name: 'Criteria 1', max: 10 }],
      judgeWeights: ev.judgeWeights || {},
      scores: ev.scores || {},
      visibleToJudges: ev.visibleToJudges || false,
      resultsVisibleToJudges: ev.resultsVisibleToJudges || false,
      phaseCategory: ev.phaseCategory || '',
      isTwoPhased: ev.isTwoPhased || false,
    };
    setEvents([...events, newEv]);
  };

  return (
    <EventsContext.Provider value={{ events, setEvents, updateEvent, createEvent }}>
      {children}
    </EventsContext.Provider>
  );
};

export const useEvents = () => {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error('useEvents must be used inside EventsProvider');
  return ctx;
};

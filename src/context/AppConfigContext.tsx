import React, { createContext, useContext, useEffect, useState } from 'react';
import { readAppConfig, updateAppConfig } from '../services/firestore';

type AppConfig = {
  twoPhaseVisibility?: { [baseName: string]: boolean };
  twoPhaseWeights?: { [baseName: string]: { phase1: number; phase2: number } };
  events?: any[];
};

const AppConfigContext = createContext<{
  config: AppConfig;
  setTwoPhaseVisibility: (baseName: string, v: boolean) => Promise<void>;
  setTwoPhaseWeights: (baseName: string, weights: { phase1: number; phase2: number }) => Promise<void>;
} | null>(null);

export const AppConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<AppConfig>({ twoPhaseVisibility: {}, twoPhaseWeights: {} });

  useEffect(() => {
    const unsub = readAppConfig((data) => {
      setConfig((prev) => ({ ...prev, ...data }));
    });
    return () => unsub && unsub();
  }, []);

  const setTwoPhaseVisibility = async (baseName: string, v: boolean) => {
    const next = { ...(config.twoPhaseVisibility || {}), [baseName]: v };
    setConfig((p) => ({ ...p, twoPhaseVisibility: next }));
    await updateAppConfig({ twoPhaseVisibility: next });
  };

  const setTwoPhaseWeights = async (baseName: string, weights: { phase1: number; phase2: number }) => {
    const next = { ...(config.twoPhaseWeights || {}), [baseName]: weights };
    setConfig((p) => ({ ...p, twoPhaseWeights: next }));
    await updateAppConfig({ twoPhaseWeights: next });
  };

  return (
    <AppConfigContext.Provider value={{ config, setTwoPhaseVisibility, setTwoPhaseWeights }}>
      {children}
    </AppConfigContext.Provider>
  );
};

export const useAppConfig = () => {
  const ctx = useContext(AppConfigContext);
  if (!ctx) throw new Error('useAppConfig must be used inside AppConfigProvider');
  return ctx;
};

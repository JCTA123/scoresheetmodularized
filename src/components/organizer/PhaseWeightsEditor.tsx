import React, { useState, useEffect } from 'react';
import { useAppConfig } from '../../context/AppConfigContext';

export default function PhaseWeightsEditor({ baseName, defaultWeights, onSave }: {
  baseName: string;
  defaultWeights: { phase1: number; phase2: number };
  onSave?: (w: { phase1: number; phase2: number }) => void;
}) {
  const { config, setTwoPhaseWeights } = useAppConfig();
  const [weights, setWeights] = useState(defaultWeights);

  useEffect(() => {
    const cfg = config.twoPhaseWeights?.[baseName];
    if (cfg) setWeights(cfg);
  }, [config, baseName]);

  const save = async () => {
    if (weights.phase1 + weights.phase2 !== 100) {
      alert('Weights must sum to 100');
      return;
    }
    await setTwoPhaseWeights(baseName, weights);
    onSave?.(weights);
  };

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <label>
        Phase 1:
        <input type="number" value={weights.phase1} onChange={(e) => setWeights({ ...weights, phase1: Number(e.target.value) })} />
      </label>
      <label>
        Phase 2:
        <input type="number" value={weights.phase2} onChange={(e) => setWeights({ ...weights, phase2: Number(e.target.value) })} />
      </label>
      <button className="btn-yellow" onClick={save}>Save Weights</button>
    </div>
  );
}

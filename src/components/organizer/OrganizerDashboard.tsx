import React from 'react';
import { useEvents } from '../../hooks/useEvents';
import { useTwoPhaseGroups } from '../../hooks/useTwoPhaseGroups';
import PhaseWeightsEditor from './PhaseWeightsEditor';
import { useAppConfig } from '../../context/AppConfigContext';
import { exportOverallSummaryPDF, exportSpecificEventPDF } from '../../utils/exports';

export default function OrganizerDashboard() {
  const { events, createEvent, updateEvent } = useEvents();
  const { groups } = useTwoPhaseGroups();
  const { config, setTwoPhaseVisibility } = useAppConfig();

  return (
    <div>
      <div className="card flex-center">
        <button className="btn-green" onClick={() => createEvent({ name: 'New Event', participants: [], judges: [] })}>➕ Add Event</button>
        <button className="btn-purple" onClick={() => exportOverallSummaryPDF(events)}>📊 Export Overall PDF</button>
      </div>

      <h2>📊 Summaries (Two-Phased Only)</h2>
      {groups.length === 0 ? <p>No combined phase summaries yet.</p> : (
        groups.map((g) => {
          const phase1 = g.phase1!;
          const phase2 = g.phase2!;
          const baseName = g.baseName;
          const weights = phase1.phaseWeights || config.twoPhaseWeights?.[baseName] || { phase1: 60, phase2: 40 };

          const participants = Array.from(new Set([...(phase1.participants || []), ...(phase2.participants || [])]));

          const scores = participants.reduce<Record<string, number>>((acc, p) => {
            const avg1 = Number((phase1 && phase1.participants.includes(p)) ? 0 : 0); // placeholder; use your calcAvg if needed
            // We'll compute final score via exported util when needed; here we just display
            acc[p] = 0;
            return acc;
          }, {});

          return (
            <div className="card" key={baseName}>
              <h3>{baseName} - Combined</h3>
              <PhaseWeightsEditor defaultWeights={weights} baseName={baseName} />
              <div style={{ marginTop: 8 }}>
                <label>
                  <input type="checkbox" checked={!!config.twoPhaseVisibility?.[baseName]} onChange={(e) => setTwoPhaseVisibility(baseName, e.target.checked)} /> Show to Judges
                </label>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

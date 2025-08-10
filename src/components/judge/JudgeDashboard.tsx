import React from 'react';
import { useEvents } from '../../hooks/useEvents';
import { useTwoPhaseGroups } from '../../hooks/useTwoPhaseGroups';
import { useAppConfig } from '../../context/AppConfigContext';
import { calcAvg } from '../../utils/calculations';

export default function JudgeDashboard() {
  const { events } = useEvents();
  const { groups } = useTwoPhaseGroups();
  const { config } = useAppConfig();

  return (
    <div>
      <h2>Assigned Events</h2>
      {events.length === 0 ? <p>No events yet.</p> : events.map((ev) => (
        <div key={ev.id} className="card">
          <h3>{ev.name}</h3>
          <table>
            <thead>
              <tr><th>Participant</th><th>Average</th></tr>
            </thead>
            <tbody>
              {ev.participants.map((p) => (
                <tr key={p}><td>{p}</td><td>{calcAvg(ev, p)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <h2>Two-Phase Combined Results (Visible)</h2>
      {groups.filter(g => !!config.twoPhaseVisibility?.[g.baseName]).map(g => {
        const phase1 = g.phase1!;
        const phase2 = g.phase2!;
        const baseName = g.baseName;
        const weights = phase1.phaseWeights || config.twoPhaseWeights?.[baseName] || { phase1: 60, phase2: 40 };

        const participants = Array.from(new Set([...(phase1.participants || []), ...(phase2.participants || [])]));
        const rows = participants.map((p) => {
          const avg1 = Number(calcAvg(phase1, p));
          const avg2 = Number(calcAvg(phase2, p));
          const final = (avg1 * weights.phase1 + avg2 * weights.phase2) / 100;
          return { name: p, avg1, avg2, final };
        }).sort((a, b) => b.final - a.final);

        return (
          <div className="card" key={baseName}>
            <h3>{baseName} - Final Combined Ranking</h3>
            <p>🎯 Phase1 {weights.phase1}% | Phase2 {weights.phase2}%</p>
            <table>
              <thead><tr><th>Participant</th><th>Phase1</th><th>Phase2</th><th>Final</th></tr></thead>
              <tbody>
                {rows.map((r, i) => <tr key={i}><td>{r.name}</td><td>{r.avg1.toFixed(2)}</td><td>{r.avg2.toFixed(2)}</td><td>{r.final.toFixed(2)}</td></tr>)}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

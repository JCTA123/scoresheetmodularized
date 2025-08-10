import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { EventType } from '../types/event';
import { calcAvg, calcTotalForJudge } from './calculations';

export const exportOverallSummaryPDF = (events: EventType[]) => {
  const doc = new jsPDF();
  let y = 20;
  doc.text('Overall Rankings', 14, y);
  y += 6;
  events.forEach((ev) => {
    const ranked = ev.participants
      .map((p) => ({ name: p, avg: Number(calcAvg(ev, p)) }))
      .sort((a, b) => b.avg - a.avg);
    (doc as any).autoTable({
      startY: y,
      head: [[`Event: ${ev.name}`, 'Avg']],
      body: ranked.map((r, i) => [`${i + 1}. ${r.name}`, r.avg.toFixed(2)]),
    });
    y = (doc as any).lastAutoTable?.finalY + 8;
  });
  doc.save('overall_summary.pdf');
};

export const exportSpecificEventPDF = (ev: EventType) => {
  const doc = new jsPDF();
  doc.text(ev.name, 14, 20);
  (doc as any).autoTable({
    startY: 28,
    head: [['Participant', ...ev.judges.map((j) => j), 'Total', 'Avg']],
    body: ev.participants.map((p) => [
      p,
      ...ev.judges.map((j) => calcTotalForJudge(ev, j, p).toFixed(2)),
      calcTotalAllJudges(ev, p).toFixed(2),
      calcAvg(ev, p),
    ]),
  });
  doc.save(`${ev.name}_summary.pdf`);
};

const calcTotalAllJudges = (ev: EventType, participant: string) =>
  ev.judges.reduce((sum, j) => sum + calcTotalForJudge(ev, j, participant), 0);

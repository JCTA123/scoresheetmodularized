import React from 'react';
import { useAuthState } from '../../hooks/useAuth';

export default function Header() {
  const { viewMode, setViewMode } = useAuthState();
  return (
    <div className="top-bar card">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <h1>🎯 Digital Scoresheet App</h1>
        <p className="text-center credits">made by JCTA</p>
      </div>

      <div className="flex-center">
        <button className="btn-blue" onClick={() => setViewMode(viewMode === 'organizer' ? 'judge' : 'organizer')}>
          Switch to {viewMode === 'organizer' ? 'Judge' : 'Organizer'} View
        </button>
      </div>
    </div>
  );
}

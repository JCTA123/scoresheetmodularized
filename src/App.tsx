import React from 'react';
import { AuthProvider } from './hooks/useAuth';
import { EventsProvider } from './hooks/useEvents';
import { AppConfigProvider } from './context/AppConfigContext';
import Header from './components/common/Header';
import OrganizerDashboard from './components/organizer/OrganizerDashboard';
import JudgeDashboard from './components/judge/JudgeDashboard';
import { useAuthState } from './hooks/useAuth';

export default function App() {
  return (
    <AuthProvider>
      <EventsProvider>
        <AppConfigProvider>
          <InnerApp />
        </AppConfigProvider>
      </EventsProvider>
    </AuthProvider>
  );
}

function InnerApp() {
  const { viewMode } = useAuthState();

  return (
    <div className="app-container">
      <Header />
      {viewMode === 'organizer' ? <OrganizerDashboard /> : <JudgeDashboard />}
    </div>
  );
}

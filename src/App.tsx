import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { DaySessionView } from './components/DaySessionView';
import { MapView } from './components/MapView';
import { SrsReviewView } from './components/SrsReviewView';
import { ExamsView } from './components/ExamsView';
import { SettingsView } from './components/SettingsView';

const AppContent: React.FC = () => {
  const { isLoaded, activeTab, isDaySessionOpen } = useApp();

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 mx-auto rounded-xl bg-brand-600 animate-pulse" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Loading FluentPath 120...
          </p>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      {activeTab === 'today' && (isDaySessionOpen ? <DaySessionView /> : <DashboardView />)}
      {activeTab === 'map' && <MapView />}
      {activeTab === 'srs' && <SrsReviewView />}
      {activeTab === 'tests' && <ExamsView />}
      {activeTab === 'settings' && <SettingsView />}
    </Layout>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

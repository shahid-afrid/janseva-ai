import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import SubmitIssue from './pages/SubmitIssue';
import Dashboard from './pages/Dashboard';
import PriorityEngine from './pages/PriorityEngine';
import Copilot from './pages/Copilot';
import ReportGenerator from './pages/ReportGenerator';
import Pitch from './pages/Pitch';
import './index.css';

export default function App() {
  const [activePage, setActivePage] = useState('landing');

  const renderPage = () => {
    switch (activePage) {
      case 'landing': return <Landing setActivePage={setActivePage} />;
      case 'submit': return <SubmitIssue />;
      case 'dashboard': return <Dashboard />;
      case 'priority': return <PriorityEngine />;
      case 'copilot': return <Copilot />;
      case 'report': return <ReportGenerator />;
      case 'pitch': return <Pitch />;
      default: return <Landing setActivePage={setActivePage} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--navy)' }}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

import { useState } from 'react';
import {
  LayoutDashboard, FileText, Brain, MessageSquare, BarChart2,
  Award, Users, Menu, X, Zap, ChevronRight
} from 'lucide-react';

const navItems = [
  { id: 'landing', label: 'Overview', icon: LayoutDashboard },
  { id: 'submit', label: 'Submit Issue', icon: FileText },
  { id: 'dashboard', label: 'MP Dashboard', icon: BarChart2 },
  { id: 'priority', label: 'AI Priority Engine', icon: Brain },
  { id: 'copilot', label: 'MP Copilot', icon: MessageSquare },
  { id: 'report', label: 'Report Generator', icon: FileText },
  { id: 'pitch', label: 'Hackathon Pitch', icon: Award },
];

export default function Sidebar({ activePage, setActivePage }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setActivePage(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          position: 'fixed', top: 16, left: 16, zIndex: 100,
          background: 'var(--surface-2)', border: '1px solid var(--border)',
          borderRadius: 8, padding: 8, cursor: 'pointer', color: 'white',
          display: 'none'
        }}
        className="mobile-menu-btn"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
            zIndex: 49, display: 'none'
          }}
          className="mobile-overlay"
        />
      )}

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div style={{ padding: '24px 20px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: 'linear-gradient(135deg, #2563eb, #10b981)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Zap size={20} color="white" />
            </div>
            <div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 17, color: 'white' }}>JanSeva AI</div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: 0.5 }}>CONSTITUENCY INTELLIGENCE</div>
            </div>
          </div>

          {/* Constituency pill */}
          <div style={{
            marginTop: 12, background: 'rgba(59,130,246,0.1)',
            border: '1px solid rgba(59,130,246,0.2)', borderRadius: 8,
            padding: '6px 12px', fontSize: 11, color: '#60a5fa'
          }}>
            📍 Rajnagar Constituency
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding: '16px 12px', flex: 1 }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, padding: '0 8px', marginBottom: 8 }}>Navigation</div>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className={`sidebar-link ${activePage === id ? 'active' : ''}`}
            >
              <Icon size={17} />
              <span style={{ flex: 1 }}>{label}</span>
              {activePage === id && <ChevronRight size={14} />}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 700, color: 'white'
            }}>AS</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'white' }}>Arvind Kumar Singh</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Member of Parliament</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

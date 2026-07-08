import { ArrowRight, BarChart2, Brain, FileText, Users, Zap, Shield, TrendingUp, MapPin, CheckCircle } from 'lucide-react';

export default function Landing({ setActivePage }) {
  const steps = [
    { icon: '🗣️', title: 'Citizens Submit', desc: 'Ward-wise issues reported via web, WhatsApp, or field agents with category & severity.' },
    { icon: '🤖', title: 'AI Prioritizes', desc: 'Our engine scores each issue using volume, severity, population impact, and proximity.' },
    { icon: '📊', title: 'MP Acts', desc: 'Dashboard surfaces top priorities, AI-written action plans, and budget recommendations.' },
    { icon: '✅', title: 'Track & Report', desc: 'Monthly reports generated automatically — ready for press, assembly, or ministry.' },
  ];

  const features = [
    { icon: <BarChart2 size={22} color="#3b82f6" />, title: 'Ward-wise Heatmap', desc: 'Visual priority map across all wards at a glance.' },
    { icon: <Brain size={22} color="#10b981" />, title: 'AI Priority Engine', desc: 'Scores every complaint with transparent reasoning.' },
    { icon: <FileText size={22} color="#f59e0b" />, title: 'Auto Report Generator', desc: 'One-click monthly constituency PDF reports.' },
    { icon: <Users size={22} color="#8b5cf6" />, title: 'MP Copilot', desc: 'Chat assistant for instant constituency insights.' },
    { icon: <Shield size={22} color="#ef4444" />, title: 'Accountability Layer', desc: 'Track resolution rates, timelines, and commitments.' },
    { icon: <TrendingUp size={22} color="#0ea5e9" />, title: 'Impact Metrics', desc: 'Citizens impacted, funds deployed, issues resolved.' },
  ];

  const stats = [
    { value: '428', label: 'Active Issues', color: '#3b82f6' },
    { value: '76', label: 'Urgent Cases', color: '#ef4444' },
    { value: '38,420', label: 'Citizens Impacted', color: '#10b981' },
    { value: '10', label: 'Wards Covered', color: '#f59e0b' },
  ];

  return (
    <div className="fade-in">
      {/* Hero */}
      <div style={{
        position: 'relative', borderRadius: 24, overflow: 'hidden',
        background: 'linear-gradient(135deg, #0b1437 0%, #111d4a 50%, #0d2060 100%)',
        border: '1px solid rgba(59,130,246,0.25)',
        padding: '72px 64px', marginBottom: 40,
        minHeight: 480, display: 'flex', alignItems: 'center'
      }}>
        {/* BG decoration */}
        <div style={{
          position: 'absolute', top: -80, right: -80, width: 400, height: 400,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: -60, width: 300, height: 300,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 680 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)',
            borderRadius: 20, padding: '6px 14px', marginBottom: 24
          }}>
            <Zap size={14} color="#34d399" />
            <span style={{ fontSize: 12, color: '#34d399', fontWeight: 600, letterSpacing: 0.5 }}>
              HACK2SKILL — CODE FOR COMMUNITIES 2026
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 900, lineHeight: 1.1,
            color: 'white', marginBottom: 20, fontFamily: 'Outfit, sans-serif'
          }}>
            <span className="gradient-text">JanSeva AI</span>
            <br />
            <span style={{ color: 'rgba(255,255,255,0.9)' }}>Constituency</span>
            <br />
            <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>Intelligence Platform</span>
          </h1>

          <p style={{ fontSize: 20, color: '#94a3b8', marginBottom: 36, lineHeight: 1.7, maxWidth: 540 }}>
            From citizen voices to data-backed public action. Turn ward complaints into AI-scored priorities, heatmaps, and MP-ready action plans.
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}
              onClick={() => setActivePage('dashboard')}>
              <BarChart2 size={18} /> Open MP Dashboard <ArrowRight size={16} />
            </button>
            <button className="btn-secondary" style={{ fontSize: 16, padding: '14px 32px' }}
              onClick={() => setActivePage('submit')}>
              <FileText size={18} /> Submit Citizen Issue
            </button>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', gap: 20, marginTop: 36, flexWrap: 'wrap' }}>
            {['🏛️ Govt. Ready', '🔒 No API Keys', '📱 Mobile Responsive', '🤖 AI-Powered'].map(b => (
              <div key={b} style={{ fontSize: 12, color: '#64748b', display: 'flex', alignItems: 'center', gap: 4 }}>
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 40
      }}>
        {stats.map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center', padding: '20px 16px' }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: s.color, fontFamily: 'Outfit, sans-serif' }}>{s.value}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* How it works */}
      <div style={{ marginBottom: 40 }}>
        <div className="section-header">
          <h2>How JanSeva AI Works</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {steps.map((s, i) => (
            <div key={i} className="card" style={{ textAlign: 'center', padding: '28px 20px' }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, margin: '0 auto 16px'
              }}>{s.icon}</div>
              <div style={{
                fontSize: 10, fontWeight: 700, color: '#3b82f6',
                textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8
              }}>Step {i + 1}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, color: 'white' }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ marginBottom: 40 }}>
        <div className="section-header">
          <h2>Platform Features</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {features.map((f, i) => (
            <div key={i} className="card" style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>{f.icon}</div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, color: 'white' }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA banner */}
      <div style={{
        borderRadius: 20, padding: '36px 48px',
        background: 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(16,185,129,0.1))',
        border: '1px solid rgba(59,130,246,0.25)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20
      }}>
        <div>
          <h3 style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 6 }}>
            Ready to explore the dashboard?
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
            See real-time ward priorities, AI scores, and auto-generated action plans.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn-primary" onClick={() => setActivePage('dashboard')}>
            <BarChart2 size={16} /> MP Dashboard
          </button>
          <button className="btn-secondary" onClick={() => setActivePage('copilot')}>
            <Brain size={16} /> Try AI Copilot
          </button>
        </div>
      </div>
    </div>
  );
}

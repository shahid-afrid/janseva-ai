import { useState } from 'react';
import { mockIssues, wardData } from '../data/mockData';
import { AlertTriangle, CheckCircle, Users, TrendingUp, MapPin } from 'lucide-react';

const heatColors = {
  critical: { bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.35)', badge: '#ef4444', label: '🔴 Critical' },
  high: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', badge: '#f59e0b', label: '🟠 High' },
  medium: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.25)', badge: '#3b82f6', label: '🔵 Medium' },
  low: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', badge: '#10b981', label: '🟢 Low' },
};

export default function Dashboard() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Roads', 'Drainage', 'Water', 'Streetlights', 'PHC', 'School', 'Waste'];

  const filtered = filter === 'All' ? mockIssues : mockIssues.filter(i => i.category === filter);
  const sorted = [...filtered].sort((a, b) => b.priorityScore - a.priorityScore);

  const statCards = [
    { label: 'Total Issues', value: '428', icon: '📋', color: '#3b82f6', sub: '+23 this week', cls: 'stat-card-blue' },
    { label: 'Urgent Issues', value: '76', icon: '🚨', color: '#ef4444', sub: 'Needs immediate action', cls: 'stat-card-red' },
    { label: 'Solved This Month', value: '119', icon: '✅', color: '#10b981', sub: '72% resolution rate', cls: 'stat-card-green' },
    { label: 'Citizens Impacted', value: '38,420', icon: '👥', color: '#f59e0b', sub: 'Across 10 wards', cls: 'stat-card-amber' },
  ];

  return (
    <div className="fade-in">
      <div className="section-header">
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20
        }}>📊</div>
        <div>
          <h2 style={{ marginBottom: 2 }}>MP Dashboard</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>
            Rajnagar Constituency — Real-time priority overview
          </p>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Last updated</div>
          <div style={{ fontSize: 13, color: '#3b82f6', fontWeight: 600 }}>July 8, 2026 – 11:42 PM</div>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {statCards.map(s => (
          <div key={s.label} className={`card ${s.cls}`} style={{ padding: 24, transition: 'all 0.3s' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span style={{ fontSize: 28 }}>{s.icon}</span>
              <div style={{
                background: `${s.color}15`, border: `1px solid ${s.color}40`,
                borderRadius: 8, padding: '3px 8px', fontSize: 10, color: s.color, fontWeight: 700
              }}>LIVE</div>
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: s.color, fontFamily: 'Outfit, sans-serif', lineHeight: 1 }}>
              {s.value}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', marginTop: 6 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: '#64748b', marginTop: 3 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Ward heatmap */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700 }}>🗺️ Ward-wise Priority Heatmap</h3>
          <div style={{ display: 'flex', gap: 12, fontSize: 12 }}>
            {Object.entries(heatColors).map(([k, v]) => (
              <span key={k} style={{ color: v.badge, display: 'flex', alignItems: 'center', gap: 4 }}>
                {v.label}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
          {wardData.map(ward => {
            const hc = heatColors[ward.heatLevel];
            return (
              <div key={ward.id} style={{
                background: hc.bg, border: `1px solid ${hc.border}`,
                borderRadius: 14, padding: 16, cursor: 'pointer',
                transition: 'all 0.2s'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: hc.badge }}>Ward {ward.id}</span>
                  <span style={{
                    fontSize: 10, padding: '2px 7px', borderRadius: 10,
                    background: `${hc.badge}20`, color: hc.badge, fontWeight: 700, textTransform: 'uppercase'
                  }}>{ward.heatLevel}</span>
                </div>
                <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 10, lineHeight: 1.3 }}>
                  {ward.name.split('–')[1]?.trim()}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: hc.badge }}>{ward.issues}</div>
                    <div style={{ fontSize: 9, color: '#64748b', textTransform: 'uppercase' }}>Issues</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#ef4444' }}>{ward.urgent}</div>
                    <div style={{ fontSize: 9, color: '#64748b', textTransform: 'uppercase' }}>Urgent</div>
                  </div>
                </div>
                <div className="progress-bar" style={{ marginTop: 10 }}>
                  <div className="progress-fill" style={{
                    width: `${Math.round((ward.solved / ward.issues) * 100)}%`,
                    background: `linear-gradient(90deg, ${hc.badge}, ${hc.badge}88)`
                  }} />
                </div>
                <div style={{ fontSize: 10, color: '#64748b', marginTop: 4 }}>
                  {Math.round((ward.solved / ward.issues) * 100)}% resolved
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Issue table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <h3 style={{ fontSize: 17, fontWeight: 700 }}>🎯 Top Priority Issues</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '5px 12px', borderRadius: 8, fontSize: 12, fontWeight: 500,
                  border: `1px solid ${filter === cat ? '#3b82f6' : 'rgba(59,130,246,0.2)'}`,
                  background: filter === cat ? 'rgba(59,130,246,0.15)' : 'transparent',
                  color: filter === cat ? '#60a5fa' : '#64748b',
                  cursor: 'pointer', transition: 'all 0.15s'
                }}
              >{cat}</button>
            ))}
          </div>
        </div>
        <div style={{ padding: '16px 0 0', overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Score</th>
                <th>Ward</th>
                <th>Issue</th>
                <th>Category</th>
                <th>Severity</th>
                <th>Recommended Action</th>
                <th>Est. Cost</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map(issue => (
                <tr key={issue.id}>
                  <td>
                    <div className={`score-ring ${issue.priorityScore >= 90 ? 'score-critical' : issue.priorityScore >= 75 ? 'score-high' : 'score-medium'}`}>
                      {issue.priorityScore}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={12} color="#64748b" />
                      <span style={{ fontWeight: 600, color: '#e2e8f0', fontSize: 13 }}>Ward {issue.ward}</span>
                    </div>
                  </td>
                  <td style={{ maxWidth: 200 }}>
                    <div style={{ color: '#e2e8f0', fontWeight: 500, fontSize: 13 }}>{issue.issue}</div>
                    <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>👥 {issue.affectedPopulation.toLocaleString()} affected</div>
                  </td>
                  <td>
                    <span className="badge badge-blue">{issue.category}</span>
                  </td>
                  <td>
                    <span className={`badge ${issue.severity === 'High' ? 'badge-high' : issue.severity === 'Medium' ? 'badge-medium' : 'badge-low'}`}>
                      {issue.severity}
                    </span>
                  </td>
                  <td style={{ maxWidth: 220, fontSize: 12 }}>{issue.recommendedAction}</td>
                  <td style={{ fontWeight: 700, color: '#f59e0b', whiteSpace: 'nowrap' }}>{issue.estimatedCost}</td>
                  <td>
                    <span style={{
                      fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 6,
                      background: issue.status === 'Escalated' ? 'rgba(239,68,68,0.15)' :
                        issue.status === 'In Progress' ? 'rgba(59,130,246,0.15)' : 'rgba(100,116,139,0.15)',
                      color: issue.status === 'Escalated' ? '#f87171' :
                        issue.status === 'In Progress' ? '#60a5fa' : '#94a3b8'
                    }}>{issue.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

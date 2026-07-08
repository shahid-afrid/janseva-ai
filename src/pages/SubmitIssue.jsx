import { useState } from 'react';
import { Upload, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react';

const categories = ['Roads', 'Drainage', 'Water', 'Streetlights', 'PHC', 'School', 'Waste'];
const severities = ['Low', 'Medium', 'High'];
const wards = Array.from({ length: 10 }, (_, i) => `Ward ${i + 1}`);

export default function SubmitIssue() {
  const [form, setForm] = useState({
    name: '', ward: '', category: '', complaint: '', severity: '', photo: null
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.ward) e.ward = 'Please select a ward';
    if (!form.category) e.category = 'Please select a category';
    if (!form.complaint.trim() || form.complaint.length < 20) e.complaint = 'Please describe the issue (min 20 chars)';
    if (!form.severity) e.severity = 'Please select severity';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
    setForm({ name: '', ward: '', category: '', complaint: '', severity: '', photo: null });
  };

  const severityColors = { Low: '#10b981', Medium: '#f59e0b', High: '#ef4444' };

  return (
    <div className="fade-in">
      <div className="section-header">
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>📝</div>
        <div>
          <h2 style={{ marginBottom: 2 }}>Submit Citizen Issue</h2>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 400 }}>
            Report your ward's problem. Our AI will classify, score, and escalate it automatically.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 24, alignItems: 'start' }}>
        {/* Form */}
        <div className="card" style={{ padding: 32 }}>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              {/* Name */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>
                  Full Name *
                </label>
                <input
                  className="form-input"
                  placeholder="e.g. Ramesh Kumar"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <p style={{ color: '#f87171', fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
              </div>

              {/* Ward */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>
                  Ward *
                </label>
                <div style={{ position: 'relative' }}>
                  <select
                    className="form-input"
                    style={{ appearance: 'none', paddingRight: 36 }}
                    value={form.ward}
                    onChange={e => setForm({ ...form, ward: e.target.value })}
                  >
                    <option value="">Select your ward</option>
                    {wards.map(w => <option key={w} value={w}>{w}</option>)}
                  </select>
                  <ChevronDown size={16} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b', pointerEvents: 'none' }} />
                </div>
                {errors.ward && <p style={{ color: '#f87171', fontSize: 12, marginTop: 4 }}>{errors.ward}</p>}
              </div>
            </div>

            {/* Category */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 10 }}>
                Category *
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setForm({ ...form, category: cat })}
                    style={{
                      padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500,
                      border: `1px solid ${form.category === cat ? '#3b82f6' : 'rgba(59,130,246,0.2)'}`,
                      background: form.category === cat ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.03)',
                      color: form.category === cat ? '#60a5fa' : '#94a3b8',
                      cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    {cat === 'Roads' ? '🛣️' : cat === 'Drainage' ? '🌊' : cat === 'Water' ? '💧' :
                      cat === 'Streetlights' ? '💡' : cat === 'PHC' ? '🏥' : cat === 'School' ? '🏫' : '🗑️'} {cat}
                  </button>
                ))}
              </div>
              {errors.category && <p style={{ color: '#f87171', fontSize: 12, marginTop: 4 }}>{errors.category}</p>}
            </div>

            {/* Complaint */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>
                Describe the Issue *
              </label>
              <textarea
                className="form-input"
                rows={5}
                placeholder="Describe the problem in detail. Include location, duration, and impact on residents..."
                value={form.complaint}
                onChange={e => setForm({ ...form, complaint: e.target.value })}
                style={{ resize: 'vertical', minHeight: 100 }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                {errors.complaint && <p style={{ color: '#f87171', fontSize: 12 }}>{errors.complaint}</p>}
                <p style={{ fontSize: 11, color: '#64748b', marginLeft: 'auto' }}>{form.complaint.length} chars</p>
              </div>
            </div>

            {/* Severity */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 10 }}>
                Severity Level *
              </label>
              <div style={{ display: 'flex', gap: 12 }}>
                {severities.map(sev => (
                  <button
                    key={sev}
                    type="button"
                    onClick={() => setForm({ ...form, severity: sev })}
                    style={{
                      flex: 1, padding: '10px 0', borderRadius: 10, fontSize: 14, fontWeight: 600,
                      border: `2px solid ${form.severity === sev ? severityColors[sev] : 'rgba(255,255,255,0.1)'}`,
                      background: form.severity === sev ? `${severityColors[sev]}20` : 'rgba(255,255,255,0.03)',
                      color: form.severity === sev ? severityColors[sev] : '#64748b',
                      cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    {sev === 'Low' ? '🟢' : sev === 'Medium' ? '🟡' : '🔴'} {sev}
                  </button>
                ))}
              </div>
              {errors.severity && <p style={{ color: '#f87171', fontSize: 12, marginTop: 4 }}>{errors.severity}</p>}
            </div>

            {/* Photo upload */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>
                Photo Evidence <span style={{ color: '#64748b', fontWeight: 400 }}>(optional)</span>
              </label>
              <div style={{
                border: '2px dashed rgba(59,130,246,0.25)', borderRadius: 12,
                padding: '28px 20px', textAlign: 'center',
                background: 'rgba(59,130,246,0.03)', cursor: 'pointer',
                transition: 'all 0.2s'
              }}
                onDragOver={e => e.preventDefault()}
              >
                <Upload size={28} color="#3b82f6" style={{ margin: '0 auto 10px' }} />
                <p style={{ fontSize: 13, color: '#94a3b8', marginBottom: 4 }}>
                  Drag & drop or <span style={{ color: '#3b82f6', cursor: 'pointer' }}>browse file</span>
                </p>
                <p style={{ fontSize: 11, color: '#64748b' }}>JPG, PNG or HEIC up to 10MB</p>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '14px' }}>
              🚀 Submit Issue to Constituency Engine
            </button>
          </form>
        </div>

        {/* Right panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* What happens next */}
          <div className="card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16, color: 'white' }}>⚙️ What happens next?</h3>
            {[
              { step: '1', text: 'AI classifies your issue by type and severity', color: '#3b82f6' },
              { step: '2', text: 'Priority score calculated (0–100 scale)', color: '#10b981' },
              { step: '3', text: 'Added to MP Dashboard ward heatmap', color: '#f59e0b' },
              { step: '4', text: 'Action plan auto-generated for officials', color: '#8b5cf6' },
              { step: '5', text: 'You get resolution status updates', color: '#0ea5e9' },
            ].map(item => (
              <div key={item.step} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start' }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                  background: `${item.color}20`, border: `1px solid ${item.color}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: item.color
                }}>{item.step}</div>
                <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.5 }}>{item.text}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14, color: 'white' }}>📊 Live Stats</h3>
            {[
              { label: 'Issues this month', value: '428', color: '#3b82f6' },
              { label: 'Avg. resolution time', value: '4.2 days', color: '#10b981' },
              { label: 'Resolution rate', value: '72%', color: '#f59e0b' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 13, color: '#94a3b8' }}>{s.label}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.value}</span>
              </div>
            ))}
          </div>

          {/* Helpline */}
          <div className="card" style={{ background: 'rgba(59,130,246,0.06)' }}>
            <div style={{ fontSize: 20, marginBottom: 8 }}>📞</div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'white', marginBottom: 4 }}>Helpline: 1800-XXX-XXXX</p>
            <p style={{ fontSize: 12, color: '#64748b' }}>Mon–Sat, 9 AM – 6 PM</p>
          </div>
        </div>
      </div>

      {/* Toast */}
      {submitted && (
        <div className="toast">
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <CheckCircle size={24} color="#10b981" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <p style={{ fontWeight: 700, fontSize: 15, color: 'white', marginBottom: 4 }}>
                Issue Submitted Successfully!
              </p>
              <p style={{ fontSize: 13, color: '#94a3b8' }}>
                Issue classified and added to constituency priority engine. Reference ID: #JS-{Math.floor(Math.random() * 9000) + 1000}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

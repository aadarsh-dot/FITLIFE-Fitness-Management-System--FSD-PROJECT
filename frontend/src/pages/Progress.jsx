import { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, BarChart, Bar, AreaChart, Area
} from 'recharts';
import { Plus, TrendingDown, TrendingUp, Flame, Dumbbell, Scale, Activity, X, Loader } from 'lucide-react';

const todayLabel = () => new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

const bmiCategory = (bmi) => {
    if (!bmi) return { label: 'N/A', color: '#aaa' };
    if (bmi < 18.5) return { label: 'Underweight', color: '#60a5fa' };
    if (bmi < 25) return { label: 'Normal', color: '#4ade80' };
    if (bmi < 30) return { label: 'Overweight', color: '#facc15' };
    return { label: 'Obese', color: '#f87171' };
};

const StatCard = ({ icon: Icon, label, value, unit, sub, color, trend }) => (
    <div className="card" style={{ padding: '20px', display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div style={{ padding: '14px', borderRadius: '14px', background: `${color}22`, color }}>
            <Icon size={26} />
        </div>
        <div style={{ flex: 1 }}>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600', marginBottom: '4px' }}>{label}</p>
            <p style={{ fontSize: '26px', fontWeight: '800', lineHeight: 1 }}>
                {value ?? '—'} <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-light)' }}>{unit}</span>
            </p>
            {sub && <p style={{ fontSize: '12px', color: 'var(--text-light)', marginTop: '4px' }}>{sub}</p>}
        </div>
        {trend !== undefined && (
            <div style={{ fontSize: '12px', fontWeight: '700', color: trend <= 0 ? '#4ade80' : '#f87171', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {trend <= 0 ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
                {Math.abs(trend)} kg
            </div>
        )}
    </div>
);

const BMIBar = ({ bmi }) => {
    const clamp = Math.min(Math.max(bmi || 0, 10), 40);
    const pct = ((clamp - 10) / 30) * 100;
    const { label, color } = bmiCategory(bmi);
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '600' }}>BMI</span>
                <span style={{ fontSize: '13px', fontWeight: '800', color }}>{bmi ? `${bmi} — ${label}` : 'Set weight & height'}</span>
            </div>
            <div style={{ height: '10px', borderRadius: '99px', background: 'linear-gradient(to right, #60a5fa 0%, #4ade80 33%, #facc15 66%, #f87171 100%)' }}>
                {bmi && <div style={{ marginLeft: `calc(${pct}% - 6px)`, width: '12px', height: '12px', borderRadius: '50%', background: 'white', border: `3px solid ${color}`, marginTop: '-1px' }} />}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '11px', color: 'var(--text-light)' }}>
                <span>Underweight &lt;18.5</span><span>Normal</span><span>Overweight</span><span>&gt;30 Obese</span>
            </div>
        </div>
    );
};

const EmptyState = ({ msg }) => (
    <div style={{ height: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', gap: '10px' }}>
        <span style={{ fontSize: '36px' }}>📋</span>
        <p style={{ fontSize: '14px', textAlign: 'center' }}>{msg}</p>
    </div>
);

// ── Main ──────────────────────────────────────────────────────────────────────
const Progress = () => {
    const { user, stats } = useAuth();
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [confirmClear, setConfirmClear] = useState(false);
    const [form, setForm] = useState({ weight: '', calories: '', workouts: '' });
    const [error, setError] = useState('');

    // ── Fetch from backend ──
    useEffect(() => {
        if (user?._id) fetchLogs();
    }, [user]);

    const fetchLogs = async () => {
        try {
            setLoading(true);
            const res = await fetch(`/api/fitness-log/${user._id}`);
            if (res.ok) setLogs(await res.json());
        } catch { /* silently fail */ }
        finally { setLoading(false); }
    };

    // ── Save entry ──
    const handleSave = async () => {
        if (!form.weight && !form.calories && !form.workouts) return;
        setSaving(true);
        setError('');
        try {
            const res = await fetch(`/api/fitness-log/${user._id}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    date: todayLabel(),
                    weight: form.weight ? parseFloat(form.weight) : null,
                    calories: form.calories ? parseInt(form.calories) : 0,
                    workouts: form.workouts ? parseInt(form.workouts) : 0,
                }),
            });
            if (res.ok) {
                const saved = await res.json();
                setLogs(prev => {
                    const idx = prev.findIndex(l => l.date === saved.date);
                    return idx >= 0
                        ? prev.map((l, i) => i === idx ? saved : l)
                        : [...prev, saved];
                });
                setForm({ weight: '', calories: '', workouts: '' });
                setShowForm(false);
            } else {
                setError('Failed to save. Please try again.');
            }
        } catch { setError('Network error. Please try again.'); }
        finally { setSaving(false); }
    };

    // ── Clear all ──
    const handleClear = async () => {
        try {
            const res = await fetch(`/api/fitness-log/${user._id}`, { method: 'DELETE' });
            if (res.ok) { setLogs([]); setConfirmClear(false); }
        } catch { /* silently fail */ }
    };

    // ── Derived stats ──
    const latest = logs[logs.length - 1];
    const first = logs[0];
    const weightDiff = logs.length >= 2 ? +(latest.weight - first.weight).toFixed(1) : undefined;
    const totalCals = logs.reduce((s, l) => s + (l.calories || 0), 0);
    const totalWork = logs.reduce((s, l) => s + (l.workouts || 0), 0);
    const avgCals = logs.length ? Math.round(totalCals / logs.length) : null;
    const h = stats?.height;
    const w = latest?.weight || stats?.weight;
    const bmi = h && w ? +((w / ((h / 100) ** 2)).toFixed(1)) : null;

    return (
        <Layout>
            {/* ── Header ── */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                <div>
                    <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '6px' }}>Fitness Log</h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Track your daily weight, calories & workout activity</p>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {logs.length > 0 && (
                        <button
                            onClick={() => setConfirmClear(true)}
                            style={{ padding: '10px 20px', borderRadius: '10px', border: '1.5px solid #f87171', background: 'transparent', color: '#f87171', fontWeight: '700', fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseEnter={e => { e.currentTarget.style.background = '#f87171'; e.currentTarget.style.color = 'white'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#f87171'; }}
                        >
                            🗑 Clear All
                        </button>
                    )}
                    <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                        <Plus size={18} style={{ marginRight: '8px' }} /> Log Today
                    </button>
                </div>
            </div>

            {/* ── Confirm Clear ── */}
            {confirmClear && (
                <div style={{ background: '#fff5f5', border: '1.5px solid #fca5a5', borderRadius: '12px', padding: '16px 24px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                    <p style={{ fontWeight: '600', color: '#b91c1c', margin: 0 }}>⚠️ This will permanently delete all your logged data. Are you sure?</p>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={handleClear} style={{ padding: '8px 20px', borderRadius: '8px', background: '#ef4444', color: 'white', border: 'none', fontWeight: '700', cursor: 'pointer' }}>Yes, Clear All</button>
                        <button onClick={() => setConfirmClear(false)} style={{ padding: '8px 20px', borderRadius: '8px', background: 'white', color: '#374151', border: '1px solid #d1d5db', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
                    </div>
                </div>
            )}

            {/* ── Log Form ── */}
            {showForm && (
                <div className="card" style={{ padding: '28px', marginBottom: '32px', border: '2px solid var(--primary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ fontSize: '18px', fontWeight: '700' }}>📋 Log Today — {todayLabel()}</h3>
                        <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)' }}><X size={20} /></button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '20px' }}>
                        {[
                            { key: 'weight', label: 'Weight (kg)', placeholder: 'e.g. 75.5' },
                            { key: 'calories', label: 'Calories Burned', placeholder: 'e.g. 450' },
                            { key: 'workouts', label: 'Workouts Done', placeholder: '0 or 1' },
                        ].map(f => (
                            <div key={f.key}>
                                <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '8px' }}>{f.label}</label>
                                <input type="number" className="input-field" placeholder={f.placeholder}
                                    value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                            </div>
                        ))}
                    </div>
                    {error && <p style={{ color: '#ef4444', fontSize: '13px', marginBottom: '12px' }}>{error}</p>}
                    <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                        {saving ? <><Loader size={16} style={{ marginRight: '8px', animation: 'spin 1s linear infinite' }} />Saving...</> : 'Save Entry'}
                    </button>
                </div>
            )}

            {/* ── Loading ── */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '80px', color: 'var(--text-light)' }}>
                    <Loader size={32} style={{ animation: 'spin 1s linear infinite', marginBottom: '12px' }} />
                    <p>Loading your fitness log...</p>
                </div>
            ) : (
                <>
                    {/* ── Summary Cards ── */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
                        <StatCard icon={Scale} label="Current Weight" value={w ?? '—'} unit="kg" color="#6a9c62" trend={weightDiff} sub={first?.weight ? `Started at ${first.weight} kg` : 'Log your first entry'} />
                        <StatCard icon={Flame} label="Avg Calories/Day" value={avgCals ?? '—'} unit="kcal" color="#f97316" sub={totalCals ? `Total: ${totalCals} kcal logged` : 'No calories logged yet'} />
                        <StatCard icon={Dumbbell} label="Total Workouts" value={totalWork} unit="sessions" color="#8b5cf6" sub={logs.length ? `Over ${logs.length} days tracked` : 'Start logging to track'} />
                        <StatCard icon={Activity} label="Days Tracked" value={logs.length} unit="days" color="#0ea5e9" sub={logs.length ? 'Keep the streak going!' : 'No entries yet'} />
                    </div>

                    {/* ── BMI ── */}
                    <div className="card" style={{ padding: '24px', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>Body Mass Index</h2>
                        <BMIBar bmi={bmi} />
                        {!bmi && <p style={{ marginTop: '12px', fontSize: '13px', color: 'var(--text-secondary)' }}>💡 Set your <strong>weight</strong> and <strong>height</strong> on the Dashboard to see your BMI here.</p>}
                    </div>

                    {/* ── Charts ── */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '28px', marginBottom: '32px' }}>
                        <div className="card" style={{ padding: '24px' }}>
                            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>⚖️ Weight Trend</h2>
                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                                {weightDiff !== undefined ? (weightDiff < 0 ? `📉 Lost ${Math.abs(weightDiff)} kg so far — great work!` : `📈 Gained ${weightDiff} kg`) : 'Log at least 2 entries to see your trend'}
                            </p>
                            {logs.length >= 2 ? (
                                <div style={{ height: '250px' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={logs}>
                                            <defs>
                                                <linearGradient id="wGrad" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#6a9c62" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#6a9c62" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                                            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                                            <YAxis domain={['dataMin - 1', 'dataMax + 1']} tick={{ fontSize: 11 }} unit=" kg" />
                                            <Tooltip formatter={v => [`${v} kg`, 'Weight']} contentStyle={{ borderRadius: '10px', fontSize: '13px' }} />
                                            <Area type="monotone" dataKey="weight" stroke="#6a9c62" strokeWidth={3} fill="url(#wGrad)" dot={{ r: 4, fill: '#6a9c62' }} />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            ) : <EmptyState msg="Log at least 2 entries with weight to view this chart" />}
                        </div>

                        <div className="card" style={{ padding: '24px' }}>
                            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>🔥 Calories Burned</h2>
                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Daily calorie burn — target 400–600 kcal</p>
                            {logs.some(l => l.calories) ? (
                                <div style={{ height: '250px' }}>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={logs}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                                            <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                                            <YAxis tick={{ fontSize: 11 }} />
                                            <Tooltip formatter={v => [`${v} kcal`, 'Calories']} contentStyle={{ borderRadius: '10px', fontSize: '13px' }} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
                                            <Bar dataKey="calories" fill="#f97316" radius={[5, 5, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            ) : <EmptyState msg="Log calories burned to see this chart" />}
                        </div>
                    </div>

                    {/* ── Workout Activity ── */}
                    <div className="card" style={{ padding: '24px', marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>🏋️ Workout Activity</h2>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px' }}>Days you completed a workout session</p>
                        {logs.some(l => l.workouts) ? (
                            <div style={{ height: '200px' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={logs}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                                        <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                                        <YAxis allowDecimals={false} tick={{ fontSize: 11 }} ticks={[0, 1]} tickFormatter={v => v === 1 ? '✅' : '—'} width={30} />
                                        <Tooltip formatter={v => [v === 1 ? 'Worked out' : 'Rest day', 'Activity']} contentStyle={{ borderRadius: '10px', fontSize: '13px' }} cursor={{ fill: 'rgba(0,0,0,0.04)' }} />
                                        <Bar dataKey="workouts" fill="#8b5cf6" radius={[5, 5, 0, 0]} maxBarSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        ) : <EmptyState msg="Log workouts (0 or 1) to track your activity" />}
                    </div>

                    {/* ── History Table ── */}
                    <div className="card" style={{ padding: '24px' }}>
                        <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '20px' }}>📅 Log History</h2>
                        {logs.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-light)' }}>
                                <p style={{ fontSize: '36px', marginBottom: '10px' }}>📋</p>
                                <p style={{ fontSize: '15px', fontWeight: '600' }}>No entries yet</p>
                                <p style={{ fontSize: '13px', marginTop: '6px' }}>Click <strong>Log Today</strong> above to record your first entry.</p>
                            </div>
                        ) : (
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '2px solid var(--border-light)', textAlign: 'left' }}>
                                            {['Date', 'Weight (kg)', 'Calories Burned', 'Workout'].map(h => (
                                                <th key={h} style={{ padding: '10px 16px', color: 'var(--text-secondary)', fontWeight: '700', fontSize: '12px', textTransform: 'uppercase' }}>{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[...logs].reverse().map((l, i) => (
                                            <tr key={i} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background 0.1s' }}
                                                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-secondary)'}
                                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                                <td style={{ padding: '12px 16px', fontWeight: '600' }}>{l.date}</td>
                                                <td style={{ padding: '12px 16px' }}>{l.weight ? `${l.weight} kg` : '—'}</td>
                                                <td style={{ padding: '12px 16px' }}>{l.calories ? `${l.calories} kcal` : '—'}</td>
                                                <td style={{ padding: '12px 16px' }}>{l.workouts ? '✅ Yes' : '— Rest'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </Layout>
    );
};

export default Progress;

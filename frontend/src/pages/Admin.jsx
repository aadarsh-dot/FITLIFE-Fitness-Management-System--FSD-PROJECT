import { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import { Users, Dumbbell, Trash2, Plus, Loader, CreditCard, X, MessageSquare, CheckCircle, AlertCircle, BookOpen } from 'lucide-react';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('workouts');
    const [workouts, setWorkouts] = useState([]);
    const [users, setUsers] = useState([]);
    const [memberships, setMemberships] = useState([]);
    const [messages, setMessages] = useState([]);
    const [feedback, setFeedback] = useState([]);
    const [articles, setArticles] = useState([]);
    const [loadingWorkouts, setLoadingWorkouts] = useState(true);
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [loadingMemberships, setLoadingMemberships] = useState(false);
    const [loadingReviews, setLoadingReviews] = useState(false);

    // Add Form State
    const [showAddForm, setShowAddForm] = useState(false);
    const [newWorkout, setNewWorkout] = useState({ title: '', category: 'Muscle Gain', level: 'Beginner', duration: '30 mins' });
    const [saving, setSaving] = useState(false);

    // Membership Form State
    const [showMembershipForm, setShowMembershipForm] = useState(false);
    const [newMembership, setNewMembership] = useState({
        planName: '',
        planType: 'Basic',
        price: 0,
        features: []
    });

    // Fetch workouts from MongoDB
    useEffect(() => {
        const fetchWorkouts = async () => {
            setLoadingWorkouts(true);
            try {
                const res = await fetch('/api/workouts');
                const data = await res.json();
                setWorkouts(data);
            } catch (err) {
                console.error('Failed to load workouts:', err);
            } finally {
                setLoadingWorkouts(false);
            }
        };
        fetchWorkouts();
    }, []);

    // Fetch users when tab is switched to users
    useEffect(() => {
        if (activeTab === 'users') {
            const fetchUsers = async () => {
                setLoadingUsers(true);
                try {
                    const res = await fetch('/api/users');
                    const data = await res.json();
                    setUsers(data);
                } catch (err) {
                    console.error('Failed to load users:', err);
                } finally {
                    setLoadingUsers(false);
                }
            };
            fetchUsers();
        }
    }, [activeTab]);

    // Fetch memberships when tab is switched to memberships
    useEffect(() => {
        if (activeTab === 'memberships') {
            const fetchMemberships = async () => {
                setLoadingMemberships(true);
                try {
                    const res = await fetch('/api/memberships/plans/all');
                    const data = await res.json();
                    setMemberships(data);
                } catch (err) {
                    console.error('Failed to load memberships:', err);
                } finally {
                    setLoadingMemberships(false);
                }
            };
            fetchMemberships();
        }
    }, [activeTab]);

    // Fetch all reviews (messages, feedback, articles) when reviews tab is active
    useEffect(() => {
        if (activeTab === 'reviews') {
            const fetchReviews = async () => {
                setLoadingReviews(true);
                try {
                    const [messagesRes, feedbackRes, articlesRes] = await Promise.all([
                        fetch('/api/messages/all'),
                        fetch('/api/feedback'),
                        fetch('/api/articles')
                    ]);
                    const messagesData = messagesRes.ok ? await messagesRes.json() : [];
                    const feedbackData = feedbackRes.ok ? await feedbackRes.json() : [];
                    const articlesData = articlesRes.ok ? await articlesRes.json() : [];
                    setMessages(messagesData);
                    setFeedback(feedbackData);
                    setArticles(articlesData);
                } catch (err) {
                    console.error('Failed to load reviews:', err);
                } finally {
                    setLoadingReviews(false);
                }
            };
            fetchReviews();
        }
    }, [activeTab]);

    const handleDeleteWorkout = async (id) => {
        if (!confirm('Are you sure you want to delete this workout?')) return;
        try {
            await fetch(`/api/workouts/${id}`, { method: 'DELETE' });
            setWorkouts(workouts.filter(w => w.id !== id));
        } catch (err) {
            alert('Failed to delete workout.');
        }
    };

    const handleDeleteUser = async (id) => {
        if (!confirm('Delete this user?')) return;
        try {
            await fetch(`/api/users/${id}`, { method: 'DELETE' });
            setUsers(users.filter(u => u._id !== id));
        } catch (err) {
            alert('Failed to delete user.');
        }
    };

    const handleAddWorkout = async () => {
        if (!newWorkout.title) return;
        setSaving(true);
        try {
            const res = await fetch('/api/workouts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newWorkout),
            });
            const created = await res.json();
            setWorkouts([...workouts, created]);
            setShowAddForm(false);
            setNewWorkout({ title: '', category: 'Muscle Gain', level: 'Beginner', duration: '30 mins' });
        } catch (err) {
            alert('Failed to create workout.');
        } finally {
            setSaving(false);
        }
    };

    const handleAddMembership = async () => {
        if (!newMembership.planName || !newMembership.price) return;
        try {
            const res = await fetch('/api/memberships', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newMembership),
            });
            const created = await res.json();
            setMemberships([...memberships, created]);
            setShowMembershipForm(false);
            setNewMembership({ planName: '', planType: 'Basic', price: 0, features: [] });
        } catch (err) {
            alert('Failed to create membership plan.');
        }
    };

    const handleDeleteMembership = async (id) => {
        if (!confirm('Delete this membership plan?')) return;
        try {
            await fetch(`/api/memberships/${id}`, { method: 'DELETE' });
            setMemberships(memberships.filter(m => m._id !== id));
        } catch (err) {
            alert('Failed to delete membership plan.');
        }
    };

    // Review Handlers
    const handleReplyToMessage = async (messageId, reply) => {
        try {
            const res = await fetch(`/api/messages/${messageId}/reply`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ reply }),
            });
            if (res.ok) {
                const updated = await res.json();
                setMessages(messages.map(m => m._id === messageId ? updated : m));
                alert('Reply sent to user!');
            }
        } catch (err) {
            alert('Failed to send reply.');
        }
    };

    const handleApproveArticle = async (articleId) => {
        try {
            const res = await fetch(`/api/articles/${articleId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 'published' }),
            });
            if (res.ok) {
                setArticles(articles.filter(a => a._id !== articleId));
                alert('Article published!');
            }
        } catch (err) {
            alert('Failed to approve article.');
        }
    };

    const handleRejectArticle = async (articleId) => {
        try {
            await fetch(`/api/articles/${articleId}`, { method: 'DELETE' });
            setArticles(articles.filter(a => a._id !== articleId));
            alert('Article rejected and removed.');
        } catch (err) {
            alert('Failed to reject article.');
        }
    };

    const Spinner = () => (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
            <Loader size={32} style={{ animation: 'spin 1s linear infinite', marginBottom: '12px' }} />
            <p>Loading from MongoDB Atlas...</p>
        </div>
    );

    return (
        <Layout>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                <h1 style={{ fontSize: '32px', fontWeight: '800' }}>Admin Dashboard</h1>
                <button
                    className="btn btn-primary"
                    onClick={() => {
                        if (activeTab === 'workouts') setShowAddForm(!showAddForm);
                        else if (activeTab === 'memberships') setShowMembershipForm(!showMembershipForm);
                        else alert('User creation disabled for safety.');
                    }}
                >
                    <Plus size={20} style={{ marginRight: '8px' }} />
                    Add New {activeTab === 'workouts' ? 'Workout' : activeTab === 'memberships' ? 'Membership Plan' : 'User'}
                </button>
            </div>

            {/* Add Workout Form */}
            {showAddForm && activeTab === 'workouts' && (
                <div className="card" style={{ padding: '24px', marginBottom: '32px', animation: 'slideUp 0.3s ease-out' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>Create New Workout Plan</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                        <div>
                            <label className="label">Title</label>
                            <input className="input-field" value={newWorkout.title} onChange={e => setNewWorkout({ ...newWorkout, title: e.target.value })} placeholder="e.g. Abs Blaster" />
                        </div>
                        <div>
                            <label className="label">Category</label>
                            <select className="input-field" value={newWorkout.category} onChange={e => setNewWorkout({ ...newWorkout, category: e.target.value })}>
                                <option>Muscle Gain</option>
                                <option>Weight Loss</option>
                                <option>Flexibility</option>
                                <option>Athlete</option>
                                <option>Endurance</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Level</label>
                            <select className="input-field" value={newWorkout.level} onChange={e => setNewWorkout({ ...newWorkout, level: e.target.value })}>
                                <option>Beginner</option>
                                <option>Intermediate</option>
                                <option>Advanced</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Duration</label>
                            <input className="input-field" value={newWorkout.duration} onChange={e => setNewWorkout({ ...newWorkout, duration: e.target.value })} placeholder="e.g. 45 mins" />
                        </div>
                    </div>
                    <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                        <button className="btn-outline" onClick={() => setShowAddForm(false)}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleAddWorkout} disabled={saving}>
                            {saving ? <><Loader size={16} style={{ marginRight: '8px', animation: 'spin 1s linear infinite' }} />Saving...</> : 'Create Plan'}
                        </button>
                    </div>
                </div>
            )}

            {/* Add Membership Form */}
            {showMembershipForm && activeTab === 'memberships' && (
                <div className="card" style={{ padding: '24px', marginBottom: '32px', animation: 'slideUp 0.3s ease-out' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>Create New Membership Plan</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                        <div>
                            <label className="label">Plan Name</label>
                            <input className="input-field" value={newMembership.planName} onChange={e => setNewMembership({ ...newMembership, planName: e.target.value })} placeholder="e.g. Premium Annual" />
                        </div>
                        <div>
                            <label className="label">Plan Type</label>
                            <select className="input-field" value={newMembership.planType} onChange={e => setNewMembership({ ...newMembership, planType: e.target.value })}>
                                <option>Basic</option>
                                <option>Premium</option>
                                <option>Elite</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Price ($)</label>
                            <input className="input-field" type="number" value={newMembership.price} onChange={e => setNewMembership({ ...newMembership, price: Number(e.target.value) })} placeholder="e.g. 99.99" />
                        </div>
                        <div>
                            <label className="label">Features (comma-separated)</label>
                            <input className="input-field" value={newMembership.features.join(', ')} onChange={e => setNewMembership({ ...newMembership, features: e.target.value.split(',').map(f => f.trim()) })} placeholder="e.g. Priority Support, Meal Plans" />
                        </div>
                    </div>
                    <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                        <button className="btn-outline" onClick={() => setShowMembershipForm(false)}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleAddMembership} disabled={!newMembership.planName || !newMembership.price}>
                            Create Plan
                        </button>
                    </div>
                </div>
            )}

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid var(--border-light)', marginBottom: '32px', overflowX: 'auto' }}>
                <button onClick={() => setActiveTab('workouts')} style={{ padding: '16px 0', fontWeight: '600', color: activeTab === 'workouts' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'workouts' ? '2px solid var(--primary)' : 'none', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Dumbbell size={20} /> Manage Workouts {!loadingWorkouts && `(${workouts.length})`}
                    </div>
                </button>
                <button onClick={() => setActiveTab('users')} style={{ padding: '16px 0', fontWeight: '600', color: activeTab === 'users' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'users' ? '2px solid var(--primary)' : 'none', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Users size={20} /> Manage Users {!loadingUsers && activeTab === 'users' && `(${users.length})`}
                    </div>
                </button>
                <button onClick={() => setActiveTab('memberships')} style={{ padding: '16px 0', fontWeight: '600', color: activeTab === 'memberships' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'memberships' ? '2px solid var(--primary)' : 'none', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CreditCard size={20} /> Memberships {!loadingMemberships && activeTab === 'memberships' && `(${memberships.length})`}
                    </div>
                </button>
                <button onClick={() => setActiveTab('reviews')} style={{ padding: '16px 0', fontWeight: '600', color: activeTab === 'reviews' ? 'var(--primary)' : 'var(--text-secondary)', borderBottom: activeTab === 'reviews' ? '2px solid var(--primary)' : 'none', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertCircle size={20} /> Reviews & Feedback {!loadingReviews && activeTab === 'reviews' && messages.length + feedback.length + articles.length > 0 && `(${messages.length + feedback.length + articles.length})`}
                    </div>
                </button>
            </div>

            {/* Content */}
            <div className="card">
                {activeTab === 'workouts' ? (
                    <div style={{ padding: '24px' }}>
                        {loadingWorkouts ? <Spinner /> : (
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Title</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Category</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Level</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Duration</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {workouts.map(plan => (
                                        <tr key={plan.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                            <td style={{ padding: '16px 12px', fontWeight: '600' }}>{plan.title}</td>
                                            <td style={{ padding: '16px 12px' }}>{plan.category}</td>
                                            <td style={{ padding: '16px 12px' }}>{plan.level}</td>
                                            <td style={{ padding: '16px 12px' }}>{plan.duration}</td>
                                            <td style={{ padding: '16px 12px' }}>
                                                <button onClick={() => handleDeleteWorkout(plan.id)} style={{ color: 'red', opacity: 0.7 }}>
                                                    <Trash2 size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                ) : activeTab === 'users' ? (
                    <div style={{ padding: '24px' }}>
                        {loadingUsers ? <Spinner /> : (
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Name</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Email</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Role</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Joined</th>
                                        <th style={{ padding: '12px', color: 'var(--text-secondary)' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(user => (
                                        <tr key={user._id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                            <td style={{ padding: '16px 12px', fontWeight: '600' }}>{user.name}</td>
                                            <td style={{ padding: '16px 12px' }}>{user.email}</td>
                                            <td style={{ padding: '16px 12px' }}>
                                                <span style={{ padding: '2px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', background: user.role === 'admin' ? '#fff3cd' : '#e8f4fd', color: user.role === 'admin' ? '#856404' : '#0c5460' }}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td style={{ padding: '16px 12px', color: 'var(--text-secondary)', fontSize: '13px' }}>
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                            <td style={{ padding: '16px 12px' }}>
                                                <button onClick={() => handleDeleteUser(user._id)} style={{ color: 'red', opacity: 0.7 }}>
                                                    <Trash2 size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                ) : activeTab === 'memberships' ? (
                    <div style={{ padding: '24px' }}>
                        {loadingMemberships ? <Spinner /> : (
                            memberships.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
                                    <p>No membership plans yet. Create one to get started!</p>
                                </div>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                                    {memberships.map(plan => (
                                        <div key={plan._id} className="card" style={{ padding: '24px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                                                <div>
                                                    <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '4px' }}>{plan.planName}</h3>
                                                    <span style={{
                                                        padding: '4px 12px',
                                                        borderRadius: '20px',
                                                        fontSize: '12px',
                                                        fontWeight: '600',
                                                        background: plan.planType === 'Elite' ? '#ffe6e6' : plan.planType === 'Premium' ? '#fff3cd' : '#e8f4fd',
                                                        color: plan.planType === 'Elite' ? '#d32f2f' : plan.planType === 'Premium' ? '#856404' : '#0c5460'
                                                    }}>
                                                        {plan.planType}
                                                    </span>
                                                </div>
                                                <button onClick={() => handleDeleteMembership(plan._id)} style={{ color: 'red', opacity: 0.7, background: 'none', border: 'none', cursor: 'pointer' }}>
                                                    <X size={20} />
                                                </button>
                                            </div>
                                            <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--primary)', marginBottom: '16px' }}>
                                                ${plan.price}
                                            </div>
                                            {plan.features && plan.features.length > 0 && (
                                                <div style={{ marginBottom: '16px' }}>
                                                    <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>Features:</p>
                                                    <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', marginLeft: '16px', lineHeight: '1.8' }}>
                                                        {plan.features.map((f, idx) => (
                                                            <li key={idx}>✓ {f}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )
                        )}
                    </div>
                ) : (
                    <div style={{ padding: '24px' }}>
                        {loadingReviews ? <Spinner /> : (
                            <div>
                                {/* Trainer Messages Section */}
                                {messages.length > 0 && (
                                    <div style={{ marginBottom: '40px' }}>
                                        <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <MessageSquare size={24} /> Trainer Messages ({messages.filter(m => m.status === 'unread').length} Unread)
                                        </h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                            {messages.map((msg) => (
                                                <div key={msg._id} className="card" style={{ padding: '20px', borderLeft: msg.status === 'unread' ? '4px solid var(--primary)' : '4px solid var(--border-light)' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                                        <div>
                                                            <h4 style={{ fontSize: '16px', fontWeight: '700' }}>{msg.subject}</h4>
                                                            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>From: <strong>{msg.userName}</strong></p>
                                                        </div>
                                                        <span style={{
                                                            padding: '4px 12px',
                                                            borderRadius: '20px',
                                                            fontSize: '11px',
                                                            fontWeight: '600',
                                                            background: msg.status === 'unread' ? '#fff3cd' : '#e8f5e9',
                                                            color: msg.status === 'unread' ? '#856404' : '#2e7d32'
                                                        }}>
                                                            {msg.status === 'unread' ? '🟡 Unread' : '✓ Replied'}
                                                        </span>
                                                    </div>
                                                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border-light)' }}>
                                                        {msg.message}
                                                    </p>
                                                    {msg.reply ? (
                                                        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px', borderLeft: '3px solid var(--primary)' }}>
                                                            <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--primary)', marginBottom: '4px' }}>Your Reply:</p>
                                                            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{msg.reply}</p>
                                                        </div>
                                                    ) : msg.status === 'unread' ? (
                                                        <details style={{ cursor: 'pointer' }}>
                                                            <summary style={{ fontWeight: '600', color: 'var(--primary)', marginBottom: '12px' }}>Click to Reply</summary>
                                                            <textarea
                                                                placeholder="Type your reply here..."
                                                                id={`reply-${msg._id}`}
                                                                style={{
                                                                    width: '100%',
                                                                    minHeight: '80px',
                                                                    padding: '12px',
                                                                    borderRadius: '8px',
                                                                    border: '1px solid var(--border-light)',
                                                                    marginBottom: '12px',
                                                                    fontFamily: 'inherit'
                                                                }}
                                                            />
                                                            <button
                                                                onClick={() => {
                                                                    const textarea = document.getElementById(`reply-${msg._id}`);
                                                                    if (textarea.value.trim()) {
                                                                        handleReplyToMessage(msg._id, textarea.value);
                                                                    }
                                                                }}
                                                                className="btn btn-primary"
                                                                style={{ width: '100%' }}
                                                            >
                                                                Send Reply
                                                            </button>
                                                        </details>
                                                    ) : null}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Articles Review Section */}
                                {articles.length > 0 && (
                                    <div style={{ marginBottom: '40px' }}>
                                        <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <BookOpen size={24} /> Articles for Review ({articles.length})
                                        </h3>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
                                            {articles.map((article) => (
                                                <div key={article._id} className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
                                                    {article.image && (
                                                        <img src={article.image} alt={article.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }} />
                                                    )}
                                                    <h4 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>{article.title}</h4>
                                                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '12px' }}>{article.content.substring(0, 80)}...</p>
                                                    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                                                        <span style={{ padding: '2px 10px', borderRadius: '15px', fontSize: '11px', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                                                            By {article.author}
                                                        </span>
                                                        <span style={{ padding: '2px 10px', borderRadius: '15px', fontSize: '11px', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                                                            {article.category}
                                                        </span>
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
                                                        <button
                                                            onClick={() => handleApproveArticle(article._id)}
                                                            style={{
                                                                flex: 1,
                                                                padding: '10px',
                                                                borderRadius: '6px',
                                                                border: 'none',
                                                                backgroundColor: '#4caf50',
                                                                color: 'white',
                                                                fontWeight: '600',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                gap: '6px'
                                                            }}
                                                        >
                                                            <CheckCircle size={16} /> Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleRejectArticle(article._id)}
                                                            style={{
                                                                flex: 1,
                                                                padding: '10px',
                                                                borderRadius: '6px',
                                                                border: 'none',
                                                                backgroundColor: '#f44336',
                                                                color: 'white',
                                                                fontWeight: '600',
                                                                cursor: 'pointer',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                gap: '6px'
                                                            }}
                                                        >
                                                            <X size={16} /> Reject
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* User Feedback Section */}
                                {feedback.length > 0 && (
                                    <div>
                                        <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '20px' }}>User Feedback ({feedback.length})</h3>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                            {feedback.map((fb) => (
                                                <div key={fb._id} className="card" style={{ padding: '20px' }}>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                                        <h4 style={{ fontSize: '14px', fontWeight: '700' }}>{fb.userName}</h4>
                                                        <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>
                                                            {new Date(fb.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                                        "{fb.text}"
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {messages.length === 0 && feedback.length === 0 && articles.length === 0 && (
                                    <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
                                        <p>No pending reviews or feedback yet!</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </Layout>
    );
};

export default Admin;

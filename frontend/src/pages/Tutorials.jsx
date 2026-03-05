import { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import { workoutPlans } from '../data/mockData';
import { PlayCircle, ExternalLink, Video, BookOpen, Eye } from 'lucide-react';

const Tutorials = () => {
    const categories = [...new Set(workoutPlans.map(p => p.category))];
    const [activeTab, setActiveTab] = useState(categories[0]);
    const [activeSection, setActiveSection] = useState('tutorials');
    const [articles, setArticles] = useState([]);
    const [loadingArticles, setLoadingArticles] = useState(false);

    const categoryLabels = {
        'Weight Loss': '🔥 Fat Burning',
        'Muscle Gain': '💪 Muscle Building',
        'Flexibility': '🧘 Flexibility',
        'Endurance': '🏃 Endurance',
        'Athlete': '⚡ Athlete',
    };

    const activePlan = workoutPlans.find(p => p.category === activeTab);

    useEffect(() => {
        if (activeSection === 'articles') {
            const fetchArticles = async () => {
                setLoadingArticles(true);
                try {
                    const res = await fetch('/api/articles');
                    if (res.ok) {
                        const data = await res.json();
                        setArticles(data);
                    }
                } catch (err) {
                    console.error('Failed to load articles:', err);
                } finally {
                    setLoadingArticles(false);
                }
            };
            fetchArticles();
        }
    }, [activeSection]);

    return (
        <Layout>
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
                    <div>
                        <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            {activeSection === 'tutorials' ? <><Video size={32} /> Exercise Tutorials</> : <><BookOpen size={32} /> Fitness Articles</>}
                        </h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
                            {activeSection === 'tutorials' ? 'Master your form with our curated video guides.' : 'Learn from expert fitness tips and health insights.'}
                        </p>
                    </div>
                </div>

                {/* Section Toggle */}
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                    <button
                        onClick={() => setActiveSection('tutorials')}
                        style={{
                            padding: '12px 24px',
                            borderRadius: '30px',
                            border: 'none',
                            backgroundColor: activeSection === 'tutorials' ? 'var(--primary)' : 'var(--bg-secondary)',
                            color: activeSection === 'tutorials' ? 'white' : 'var(--text-secondary)',
                            fontWeight: '700',
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        <Video size={16} style={{ marginRight: '8px', display: 'inline' }} /> Tutorials
                    </button>
                    <button
                        onClick={() => setActiveSection('articles')}
                        style={{
                            padding: '12px 24px',
                            borderRadius: '30px',
                            border: 'none',
                            backgroundColor: activeSection === 'articles' ? 'var(--primary)' : 'var(--bg-secondary)',
                            color: activeSection === 'articles' ? 'white' : 'var(--text-secondary)',
                            fontWeight: '700',
                            fontSize: '14px',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        <BookOpen size={16} style={{ marginRight: '8px', display: 'inline' }} /> Articles
                    </button>
                </div>

                {activeSection === 'tutorials' ? (
                    <>
                        {/* Category Tabs */}
                        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '32px' }}>
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveTab(cat)}
                                    style={{
                                        padding: '12px 24px',
                                        borderRadius: '30px',
                                        border: 'none',
                                        backgroundColor: activeTab === cat ? 'var(--primary)' : 'white',
                                        color: activeTab === cat ? 'white' : 'var(--text-secondary)',
                                        fontWeight: '700',
                                        fontSize: '16px',
                                        cursor: 'pointer',
                                        whiteSpace: 'nowrap',
                                        boxShadow: activeTab === cat ? 'var(--shadow-md)' : 'none',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {categoryLabels[cat] || cat}
                                </button>
                            ))}
                        </div>

                        {/* Main Video Section */}
                        {activePlan && (
                            <div className="card" style={{ padding: '0', overflow: 'hidden', marginBottom: '40px' }}>
                                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, backgroundColor: '#000' }}>
                                    <iframe
                                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                                        src={`https://www.youtube.com/embed/${activePlan.videoId}`}
                                        title={activePlan.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                                <div style={{ padding: '24px' }}>
                                    <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>{activePlan.title} - Full Routine</h2>
                                    <p style={{ color: 'var(--text-secondary)' }}>Follow along with this full {activePlan.duration} session.</p>
                                </div>
                            </div>
                        )}

                        {/* Individual Exercise Breakdown */}
                        {activePlan && activePlan.exercises && (
                            <div>
                                <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Exercise Breakdown</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                                    {activePlan.exercises.map((ex, idx) => (
                                        <div key={idx} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                                <div style={{
                                                    width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', color: 'var(--text-secondary)'
                                                }}>
                                                    {idx + 1}
                                                </div>
                                                <a
                                                    href={`https://www.youtube.com/results?search_query=how+to+do+${ex.name.replace(' ', '+')}+exercise`}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="btn-outline"
                                                    style={{ padding: '8px 12px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}
                                                >
                                                    <PlayCircle size={14} /> Watch Demo
                                                </a>
                                            </div>
                                            <h4 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>{ex.name}</h4>
                                            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.5', flex: 1 }}>
                                                {ex.guide}
                                            </p>
                                            <div style={{
                                                backgroundColor: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px',
                                                fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)',
                                                display: 'flex', justifyContent: 'space-between'
                                            }}>
                                                <span>{ex.sets} Sets</span>
                                                <span>{ex.reps}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div>
                        {loadingArticles ? (
                            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
                                <p>Loading articles...</p>
                            </div>
                        ) : articles.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
                                <p>No articles available yet. Check back soon!</p>
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
                                {articles.map((article) => (
                                    <div key={article._id} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
                                        {article.image && (
                                            <img
                                                src={article.image}
                                                alt={article.title}
                                                style={{
                                                    width: '100%',
                                                    height: '180px',
                                                    objectFit: 'cover',
                                                    borderRadius: '8px',
                                                    marginBottom: '16px'
                                                }}
                                            />
                                        )}
                                        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                                            <span style={{
                                                padding: '4px 12px',
                                                borderRadius: '20px',
                                                backgroundColor: 'var(--bg-secondary)',
                                                fontSize: '12px',
                                                fontWeight: '600',
                                                color: 'var(--primary)'
                                            }}>
                                                {article.category}
                                            </span>
                                            {article.tags?.map((tag) => (
                                                <span key={tag} style={{
                                                    padding: '4px 12px',
                                                    borderRadius: '20px',
                                                    backgroundColor: '#f0f0f0',
                                                    fontSize: '12px',
                                                    color: 'var(--text-secondary)'
                                                }}>
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                        <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px', flex: 1 }}>
                                            {article.title}
                                        </h3>
                                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px', lineHeight: '1.6' }}>
                                            {article.content.substring(0, 100)}...
                                        </p>
                                        <div style={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            fontSize: '12px',
                                            color: 'var(--text-light)',
                                            paddingTop: '12px',
                                            borderTop: '1px solid var(--border-light)'
                                        }}>
                                            <span>By {article.author}</span>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Eye size={14} /> {article.views} Views
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

            </div>
        </Layout>
    );
};

export default Tutorials;

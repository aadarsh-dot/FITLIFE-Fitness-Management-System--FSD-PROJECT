import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { workoutPlans } from '../data/mockData';
import { Clock, BarChart, PlayCircle, Info, X } from 'lucide-react';

const WorkoutDetails = () => {
    const { id } = useParams();
    const plan = workoutPlans.find(p => p.id === parseInt(id));
    const [isPlaying, setIsPlaying] = useState(false);
    const [selectedExercise, setSelectedExercise] = useState(null);

    if (!plan) return <Layout><div>Plan not found</div></Layout>;

    return (
        <Layout>
            <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                {/* Header */}
                <div style={{ marginBottom: '32px' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px' }}>{plan.category}</span>
                    <h1 style={{ fontSize: '40px', fontWeight: '800', margin: '12px 0', lineHeight: 1.1 }}>{plan.title}</h1>
                    <div style={{ display: 'flex', gap: '24px', color: 'var(--text-secondary)', fontSize: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Clock size={20} /> {plan.duration}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <BarChart size={20} /> {plan.level}
                        </div>
                    </div>
                </div>

                {/* Video Player / Placeholder */}
                <div style={{
                    width: '100%',
                    aspectRatio: '16/9',
                    backgroundColor: '#000',
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: '40px',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    {isPlaying ? (
                        <iframe
                            width="100%"
                            height="100%"
                            src={`https://www.youtube.com/embed/${plan.videoId}?autoplay=1`}
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <div
                            style={{ width: '100%', height: '100%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            onClick={() => setIsPlaying(true)}
                        >
                            <img
                                src={plan.image}
                                alt="Thumbnail"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6, position: 'absolute', top: 0, left: 0 }}
                            />
                            <button style={{
                                zIndex: 10,
                                color: 'white',
                                transition: 'transform 0.2s'
                            }}>
                                <PlayCircle size={80} fill="rgba(0,0,0,0.5)" />
                            </button>
                        </div>
                    )}
                </div>

                {/* Exercises List */}
                <div className="card" style={{ padding: '32px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Workout Routine</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {plan.exercises?.map((exercise, index) => (
                            <div key={index} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--bg-secondary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: '700',
                                    color: 'var(--text-secondary)',
                                    flexShrink: 0
                                }}>
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>{exercise.name}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{exercise.sets} Sets • {exercise.reps}</p>
                                </div>
                                <div style={{ marginLeft: 'auto' }}>
                                    <button
                                        className="btn-outline"
                                        style={{ padding: '8px 16px', fontSize: '14px' }}
                                        onClick={() => setSelectedExercise(exercise)}
                                    >
                                        View Guide
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '40px', borderTop: '1px solid var(--border-light)', paddingTop: '24px' }}>
                        <button className="btn btn-primary" style={{ width: '100%' }}>
                            Mark Workout as Complete
                        </button>
                    </div>
                </div>

                {/* Guide Modal */}
                {selectedExercise && (
                    <div style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.7)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        padding: '20px'
                    }} onClick={() => setSelectedExercise(null)}>
                        <div style={{
                            backgroundColor: 'white',
                            padding: '32px',
                            borderRadius: '24px',
                            maxWidth: '500px',
                            width: '100%',
                            position: 'relative'
                        }} onClick={e => e.stopPropagation()}>
                            <button
                                onClick={() => setSelectedExercise(null)}
                                style={{ position: 'absolute', top: '20px', right: '20px', color: 'var(--text-light)' }}
                            >
                                <X size={24} />
                            </button>

                            <h3 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '16px', color: 'var(--primary)' }}>
                                {selectedExercise.name}
                            </h3>

                            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
                                <p style={{ fontWeight: '600', marginBottom: '4px' }}>Instruction:</p>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>{selectedExercise.guide}</p>
                            </div>

                            <div style={{ display: 'flex', gap: '24px' }}>
                                <div>
                                    <span style={{ fontSize: '12px', color: 'var(--text-light)', fontWeight: '600', textTransform: 'uppercase' }}>Sets</span>
                                    <p style={{ fontSize: '20px', fontWeight: '700' }}>{selectedExercise.sets}</p>
                                </div>
                                <div>
                                    <span style={{ fontSize: '12px', color: 'var(--text-light)', fontWeight: '600', textTransform: 'uppercase' }}>Reps</span>
                                    <p style={{ fontSize: '20px', fontWeight: '700' }}>{selectedExercise.reps}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default WorkoutDetails;

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { dietPlans } from '../data/mockData';
import { ChefHat, Check } from 'lucide-react';
import PaymentModal from '../components/common/PaymentModal';

const Diet = () => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const navigate = useNavigate();

    return (
        <Layout>
            <div style={{ textAlign: 'center', marginBottom: '48px', maxWidth: '600px', margin: '0 auto 48px auto' }}>
                <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px' }}>Nutrition Plans</h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
                    Fuel your body with expert-designed meal plans tailored to your fitness goals.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '40px'
            }}>
                {dietPlans.map((plan) => (
                    <div key={plan.id} className="card">
                        <div style={{ height: '240px', position: 'relative' }}>
                            <img src={plan.image} alt={plan.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                                padding: '24px',
                                color: 'white'
                            }}>
                                <h3 style={{ fontSize: '24px', fontWeight: '700' }}>{plan.title}</h3>
                                <span style={{ fontWeight: '500', opacity: 0.9 }}>{plan.goal}</span>
                            </div>
                        </div>

                        <div style={{ padding: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                                <ChefHat size={20} />
                                <span style={{ fontWeight: '600' }}>{plan.calories} / day</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Check size={20} color="var(--secondary)" />
                                    <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Personalized daily meal schedule</span>
                                </div>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Check size={20} color="var(--secondary)" />
                                    <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Healthy recipes with macro breakdown</span>
                                </div>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <Check size={20} color="var(--secondary)" />
                                    <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>Weekly shopping lists included</span>
                                </div>
                            </div>

                            <button
                                className="btn btn-primary"
                                style={{ width: '100%' }}
                                onClick={() => setSelectedPlan(plan)}
                            >
                                Start Plan
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedPlan && (
                <PaymentModal
                    plan={selectedPlan}
                    onClose={() => setSelectedPlan(null)}
                    onSuccess={() => navigate('/dashboard')}
                />
            )}
        </Layout>
    );
};

export default Diet;

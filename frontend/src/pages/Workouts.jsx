import { useState } from 'react';
import Layout from '../components/layout/Layout';
import { workoutPlans } from '../data/mockData';
import { Link } from 'react-router-dom';
import { Filter, Search } from 'lucide-react';

const Workouts = () => {
  const [filter, setFilter] = useState('Weight Loss');

  const categories = ['Weight Loss', 'Muscle Gain', 'Flexibility', 'Endurance', 'Athlete'];

  const filteredPlans = workoutPlans.filter(plan => plan.category === filter);

  return (
    <Layout>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '16px' }}>Workout Plans</h1>

        {/* Search & Filter Bar */}
        <div style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
          alignItems: 'center'
        }}>
          <div style={{
            position: 'relative',
            flexGrow: 1,
            maxWidth: '400px'
          }}>
            <Search size={20} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
            <input
              type="text"
              placeholder="Search workouts..."
              className="input-field"
              style={{ paddingLeft: '40px' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '24px',
                  border: `1px solid ${filter === cat ? 'var(--primary)' : 'var(--border-light)'}`,
                  backgroundColor: filter === cat ? 'var(--primary)' : 'white',
                  color: filter === cat ? 'white' : 'var(--text-primary)',
                  fontWeight: '600',
                  fontSize: '14px',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '32px'
      }}>
        {filteredPlans.map((plan) => (
          <Link key={plan.id} to={`/workouts/${plan.id}`} className="card" style={{ display: 'block', textDecoration: 'none' }}>
            <div style={{ height: '220px', backgroundColor: '#eee', position: 'relative' }}>
              <img src={plan.image} alt={plan.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute',
                top: '12px',
                left: '12px',
                backgroundColor: 'white',
                padding: '4px 12px',
                borderRadius: '16px',
                fontSize: '12px',
                fontWeight: '700',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {plan.level}
              </div>
            </div>
            <div style={{ padding: '24px' }}>
              <div style={{ fontSize: '12px', color: 'var(--secondary)', fontWeight: '700', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{plan.category}</div>
              <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px', color: 'var(--text-primary)' }}>{plan.title}</h3>
              <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.5 }}>
                {plan.description}
              </p>
              <div style={{ fontSize: '14px', color: 'var(--text-light)', fontWeight: '500' }}>
                {plan.duration} • 12 Exercises
              </div>
            </div>
          </Link>
        ))
        }
      </div >
    </Layout >
  );
};

export default Workouts;

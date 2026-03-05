import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Dumbbell, ArrowRight, Loader } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        medicalCondition: '',
        password: '',
        confirmPassword: '',
        role: 'user'
    });
    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (formData.password.length < 4) {
            setError('Password must be at least 4 characters');
            return;
        }
        setIsLoading(true);
        const result = await register(formData);
        setIsLoading(false);
        if (result.success) {
            if (result.user?.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } else {
            setError(result.error || 'Registration failed');
        }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', backgroundColor: '#fff' }}>
            {/* Left Side - Image/Brand (Swapped for variety) */}
            <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, #D8E983 0%, #A5C89E 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }} className="hidden-mobile">
                <div style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.2, backgroundImage: 'url("https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div style={{ position: 'relative', color: 'white', padding: '60px', maxWidth: '600px' }}>
                    <h2 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '24px', lineHeight: 1.1 }}>Join the Movement.</h2>
                    <p style={{ fontSize: '20px', opacity: 0.9 }}>Create an account to start your personalized fitness journey today.</p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px', overflowY: 'auto' }}>
                <div style={{ maxWidth: '450px', width: '100%', margin: '0 auto', paddingTop: '40px', paddingBottom: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', color: 'var(--secondary)' }}>
                        <Dumbbell size={32} />
                        <span style={{ fontSize: '24px', fontWeight: '800', marginLeft: '8px' }}>FitLife</span>
                    </div>

                    <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '12px', color: 'var(--text-primary)' }}>Create an account</h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>
                        It's free and easy to get started.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                            <button type="button" onClick={() => setFormData({ ...formData, role: 'user' })} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: formData.role === 'user' ? '2px solid var(--secondary)' : '1px solid var(--border-light)', background: formData.role === 'user' ? 'var(--bg-accent)' : 'transparent', fontWeight: '600', color: formData.role === 'user' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Sign up as User</button>
                            <button type="button" onClick={() => setFormData({ ...formData, role: 'admin' })} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: formData.role === 'admin' ? '2px solid var(--secondary)' : '1px solid var(--border-light)', background: formData.role === 'admin' ? 'var(--bg-accent)' : 'transparent', fontWeight: '600', color: formData.role === 'admin' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Sign up as Admin</button>
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <input type="text" name="name" placeholder="Full Name" className="input-field" value={formData.name} onChange={handleChange} required disabled={isLoading} />
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <input type="email" name="email" placeholder="Email Address" className="input-field" value={formData.email} onChange={handleChange} required disabled={isLoading} />
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <input type="number" name="age" placeholder="Age" className="input-field" value={formData.age} onChange={handleChange} required disabled={isLoading} />
                        </div>
                        {formData.role === 'user' && (
                            <div style={{ marginBottom: '20px' }}>
                                <textarea
                                    name="medicalCondition"
                                    placeholder="Medical Conditions (Optional) - Any conditions we should know about?"
                                    className="input-field"
                                    value={formData.medicalCondition}
                                    onChange={handleChange}
                                    style={{ minHeight: '80px', paddingTop: '12px', resize: 'vertical' }}
                                    disabled={isLoading}
                                />
                            </div>
                        )}
                        <div style={{ marginBottom: '20px' }}>
                            <input type="password" name="password" placeholder="Password (min 4 chars)" className="input-field" value={formData.password} onChange={handleChange} required disabled={isLoading} />
                        </div>
                        <div style={{ marginBottom: '24px' }}>
                            <input type="password" name="confirmPassword" placeholder="Confirm Password" className="input-field" value={formData.confirmPassword} onChange={handleChange} required disabled={isLoading} />
                        </div>

                        {error && <div style={{ color: 'red', marginBottom: '16px', fontSize: '14px', padding: '8px 12px', background: '#fff0f0', borderRadius: '8px', border: '1px solid #ffcccc' }}>{error}</div>}

                        <button type="submit" className="btn" style={{
                            width: '100%', height: '56px', fontSize: '18px',
                            backgroundColor: 'var(--secondary)', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }} disabled={isLoading}>
                            {isLoading ? (
                                <><Loader size={20} style={{ marginRight: '8px', animation: 'spin 1s linear infinite' }} /> Creating account...</>
                            ) : (
                                <><span>Get Started</span><ArrowRight size={20} style={{ marginLeft: '8px' }} /></>
                            )}
                        </button>
                    </form>

                    <div style={{ marginTop: '32px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px' }}>
                        Already have an account? <Link to="/" style={{ color: 'var(--secondary)', fontWeight: '600', textDecoration: 'underline' }}>Log in</Link>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) { .hidden-mobile { display: none !important; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
};

export default Register;

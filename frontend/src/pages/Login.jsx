import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Dumbbell, ArrowRight, Loader } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginType, setLoginType] = useState('user');
    const { login, logout } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const result = await login(username || email, password);
        setIsLoading(false);
        if (result.success) {
            if (loginType === 'admin' && result.user?.role !== 'admin') {
                logout(); // Log them back out if they are not an admin
                setError('You do not have admin privileges.');
                return;
            }
            if (result.user?.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } else {
            setError(result.error || 'Invalid credentials');
        }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', backgroundColor: '#fff' }}>
            {/* Left Side - Form */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px' }}>
                <div style={{ maxWidth: '450px', width: '100%', margin: '0 auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', color: 'var(--primary)' }}>
                        <Dumbbell size={32} />
                        <span style={{ fontSize: '24px', fontWeight: '800', marginLeft: '8px' }}>FitLife</span>
                    </div>

                    <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '12px', color: 'var(--text-primary)' }}>Welcome back</h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>
                        Login to access your personalized workout plans and track your progress.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                            <button type="button" onClick={() => setLoginType('user')} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: loginType === 'user' ? '2px solid var(--primary)' : '1px solid var(--border-light)', background: loginType === 'user' ? 'var(--bg-accent)' : 'transparent', fontWeight: '600', color: loginType === 'user' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>User Login</button>
                            <button type="button" onClick={() => setLoginType('admin')} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: loginType === 'admin' ? '2px solid var(--primary)' : '1px solid var(--border-light)', background: loginType === 'admin' ? 'var(--bg-accent)' : 'transparent', fontWeight: '600', color: loginType === 'admin' ? 'var(--text-primary)' : 'var(--text-secondary)' }}>Admin Login</button>
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <input
                                type="text"
                                placeholder="Username"
                                className="input-field"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <input
                                type="email"
                                placeholder="Email"
                                className="input-field"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        <div style={{ marginBottom: '24px' }}>
                            <input
                                type="password"
                                placeholder="Password"
                                className="input-field"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        {error && <div style={{ color: 'red', marginBottom: '16px', fontSize: '14px', padding: '8px 12px', background: '#fff0f0', borderRadius: '8px', border: '1px solid #ffcccc' }}>{error}</div>}

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', height: '56px', fontSize: '18px' }} disabled={isLoading}>
                            {isLoading ? (
                                <><Loader size={20} style={{ marginRight: '8px', animation: 'spin 1s linear infinite' }} /> Signing in...</>
                            ) : (
                                <><span>Continue</span><ArrowRight size={20} style={{ marginLeft: '8px' }} /></>
                            )}
                        </button>
                    </form>

                    <div style={{ marginTop: '32px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px' }}>
                        Don't have an account? <Link to="/register" style={{ color: 'var(--text-primary)', fontWeight: '600', textDecoration: 'underline' }}>Sign up</Link>
                    </div>
                </div>
            </div>

            {/* Right Side - Image/Brand */}
            <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, #A5C89E 0%, #AEB877 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }} className="hidden-mobile">
                <div style={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.2, backgroundImage: 'url("https://images.unsplash.com/photo-1549476464-37392f717541?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div style={{ position: 'relative', color: 'white', padding: '60px', maxWidth: '600px' }}>
                    <h2 style={{ fontSize: '48px', fontWeight: '800', marginBottom: '24px', lineHeight: 1.1 }}>Transform Your Body, Transform Your Life.</h2>
                    <p style={{ fontSize: '20px', opacity: 0.9 }}>Join thousands of users achieving their fitness goals with our premium workout plans and expert guidance.</p>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) { .hidden-mobile { display: none !important; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
};

export default Login;

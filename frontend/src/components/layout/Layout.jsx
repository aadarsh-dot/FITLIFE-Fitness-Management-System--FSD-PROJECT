import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
            <Navbar />
            <main className="container" style={{ padding: '40px 24px' }}>
                {children}
            </main>
        </div>
    );
};

export default Layout;

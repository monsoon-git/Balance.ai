import { Link, useLocation, Outlet } from 'react-router-dom';
import { Home, Activity, MessageSquare, User, Menu, BrainCircuit } from 'lucide-react';
import { motion as Motion } from 'framer-motion';

const Layout = () => {
    const location = useLocation();
    const isLanding = location.pathname === '/' || location.pathname === '/auth';

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            paddingBottom: isLanding ? '0' : '80px' // Space for mobile nav
        }}>
            {/* Top Navigation (Always visible, distinct styles for Landing vs App) */}
            <nav style={{
                padding: '12px 16px', // Original padding
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: isLanding ? 'transparent' : 'var(--bg-card)',
                backdropFilter: 'blur(10px)',
                position: 'sticky',
                top: 0,
                zIndex: 50
            }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <BrainCircuit color="var(--primary)" size={28} />
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '-0.5px' }}>
                        Balance<span style={{ color: 'var(--primary)' }}>AI</span>
                    </span>
                </Link>

                {isLanding ? (
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <Link to="/auth" style={{ fontWeight: 600 }}>Log In</Link>
                    </div>
                ) : (
                    <div className="desktop-nav" style={{ display: 'none', gap: '24px' }}>
                        {/* Hidden on mobile, handled by CSS media query ideally, 
                but for simplicity we'll just rely on Bottom Nav for mobile 
                and maybe add a Desktop Nav later if needed. 
                For now, just a User icon for desktop header. */}
                        <User size={24} color="var(--text-muted)" />
                    </div>
                )}
            </nav>

            {/* Main Content Area */}
            <main style={{ flex: 1, position: 'relative' }}>
                <Outlet />
            </main>

            {/* Mobile Bottom Navigation (App Only) */}
            {!isLanding && (
                <Motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    style={{
                        position: 'fixed',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        background: 'var(--bg-app)',
                        borderTop: '1px solid var(--bg-card-hover)',
                        padding: '12px 24px',
                        display: 'flex',
                        justifyContent: 'space-around',
                        zIndex: 50,
                        paddingBottom: 'safe-area-inset-bottom'
                    }}
                >
                    <NavItem to="/dashboard" icon={<Home />} label="Home" active={location.pathname === '/dashboard'} />
                    <NavItem to="/quiz" icon={<Activity />} label="Check-in" active={location.pathname === '/quiz'} />
                    <NavItem to="/chat" icon={<MessageSquare />} label="Chat" active={location.pathname === '/chat'} />
                    <NavItem to="/profile" icon={<User />} label="Profile" active={location.pathname === '/profile'} />
                </Motion.div>
            )}
        </div>
    );
};

const NavItem = ({ to, icon, label, active }) => (
    <Link to={to} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        color: active ? 'var(--primary)' : 'var(--text-muted)',
        transition: 'color 0.2s'
    }}>
        {icon}
        <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{label}</span>
    </Link>
);

export default Layout;

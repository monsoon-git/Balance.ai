import { motion as Motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    // Note: Using inline styles for quick integration with CSS variables if not using Tailwind. 
    // However, since we defined CSS variables in index.css, let's use a style object map or just className for structure + style tags.
    // Wait, I am using Vanilla CSS variables but I stuck some tailwind-like classes in the string above out of habit.
    // I must correct this to use standard CSS classes or inline styles backed by my CSS variables.

    /* Retrying with correct Vanilla CSS approach using the variables defined */

    const getStyle = () => {
        switch (variant) {
            case 'primary':
                return {
                    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                    color: '#fff',
                    boxShadow: '0 4px 12px var(--primary-glow)'
                };
            case 'secondary':
                return {
                    background: 'rgba(56, 189, 248, 0.15)',
                    border: '1px solid var(--primary)',
                    color: 'var(--primary)'
                };
            case 'ghost':
                return {
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: 'var(--text-main)'
                };
            default:
                return {};
        }
    };

    return (
        <Motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            style={{
                padding: '12px 24px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '1rem',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                ...getStyle(),
            }}
            className={className}
            onClick={onClick}
            {...props}
        >
            {children}
        </Motion.button>
    );
};

export default Button;

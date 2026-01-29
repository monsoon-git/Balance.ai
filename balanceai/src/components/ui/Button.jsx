import { motion } from 'framer-motion';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
    const baseStyle = "px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2";

    const variants = {
        primary: "bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white shadow-lg shadow-[var(--primary-glow)] hover:opacity-90",
        secondary: "bg-[var(--bg-card)] border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--bg-card-hover)]",
        ghost: "text-[var(--text-muted)] hover:text-white hover:bg-[var(--bg-card-hover)]"
    };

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
        <motion.button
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
        </motion.button>
    );
};

export default Button;

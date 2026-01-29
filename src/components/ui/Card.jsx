import { motion as Motion } from 'framer-motion';

const Card = ({ children, className = '', delay = 0 }) => {
    return (
        <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
            className={`glass-panel ${className}`}
            style={{
                padding: '24px',
                borderRadius: 'var(--radius-md)',
                /* glass-panel class handles background and blur */
            }}
        >
            {children}
        </Motion.div>
    );
};

export default Card;

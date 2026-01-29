import { motion as Motion } from 'framer-motion';

const PageTransition = ({ children }) => {
    return (
        <Motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ width: '100%', height: '100%' }}
        >
            {children}
        </Motion.div>
    );
};

export default PageTransition;

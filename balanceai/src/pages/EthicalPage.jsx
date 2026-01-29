import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';

const EthicalPage = () => {
    const navigate = useNavigate();

    return (
        <PageTransition>
            <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', paddingBottom: '100px' }}>
                <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', color: 'var(--text-muted)' }}>
                    <ChevronLeft size={20} /> Back
                </button>

                <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Ethical AI & Privacy</h1>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '32px' }}>
                    Understanding how our technology works for you, safely.
                </p>

                <section style={{ display: 'grid', gap: '24px' }}>
                    <PolicyCard
                        title="Assistive, Not Diagnostic"
                        content="Our AI is designed to provide wellness insights and motivation. It is not a substitute for professional medical advice, diagnosis, or treatment."
                    />
                    <PolicyCard
                        title="Privacy First"
                        content="Your facial analysis data is processed locally on your device in real-time. We do not store or transmit raw video footage to any cloud server."
                    />
                    <PolicyCard
                        title="User Control"
                        content="You have full ownership of your data. You can export or delete your wellness history at any time through the settings."
                    />
                    <PolicyCard
                        title="Explainable Results"
                        content="We believe in transparency. When you receive a score, our AI Chatbot is available to explain exactly which factors contributed to that result."
                    />
                </section>
            </div>
        </PageTransition>
    );
};

const PolicyCard = ({ title, content }) => (
    <div style={{ padding: '24px', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--primary)' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{title}</h3>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{content}</p>
    </div>
);

export default EthicalPage;

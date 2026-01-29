import { MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../ui/Button';

const ChatWidget = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            gridColumn: 'span 2',
            background: 'linear-gradient(135deg, var(--secondary), var(--primary))',
            borderRadius: 'var(--radius-md)',
            padding: '24px',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
        }}>
            <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>AI Wellness Coach</h3>
                <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '0' }}>
                    "How can I improve my sleep score?"
                </p>
            </div>
            <Button
                onClick={() => navigate('/chat')}
                style={{ background: 'white', color: 'var(--primary)', padding: '10px 16px' }}
            >
                <MessageCircle size={20} /> Chat
            </Button>
        </div>
    );
};

export default ChatWidget;

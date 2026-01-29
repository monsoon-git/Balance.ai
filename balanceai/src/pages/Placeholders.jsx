
const PlaceholderPage = ({ title }) => (
    <div style={{ padding: '24px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>{title}</h1>
        <div style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: '16px' }}>
            Module Coming Soon
        </div>
    </div>
);

export const OnboardingPage = () => <PlaceholderPage title="Onboarding" />;
export const QuizPage = () => <PlaceholderPage title="Wellness Quiz" />;
export const AnalysisPage = () => <PlaceholderPage title="AI Analysis" />;
export const ChatPage = () => <PlaceholderPage title="AI Chatbot" />;
export const ProfilePage = () => <PlaceholderPage title="User Profile" />;

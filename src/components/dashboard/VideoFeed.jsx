import { Play } from 'lucide-react';
import Card from '../ui/Card';

const VideoFeed = () => {
    const videos = [
        { title: "5 Min Bedtime Yoga", category: "Yoga", color: "#A78BFA" },
        { title: "Focus Meditation", category: "Mind", color: "#34D399" },
        { title: "Healthy Snack Ideas", category: "Food", color: "#FBBF24" },
        { title: "Stress Relief Breath", category: "Self", color: "#60A5FA" },
    ];

    return (
        <div style={{ gridColumn: 'span 2' }}>
            <h3 style={{ marginBottom: '16px' }}>Wellness Shorts & Reels</h3>
            <div style={{
                display: 'flex',
                flexDirection: 'column', // Vertical stack
                gap: '16px',
                maxHeight: '500px', // Scrollable container
                overflowY: 'auto',
                paddingRight: '8px'
            }}>
                {videos.map((vid, idx) => (
                    <div key={idx} style={{
                        width: '100%',
                        minHeight: '200px',
                        background: vid.color,
                        borderRadius: '16px',
                        flexShrink: 0,
                        position: 'relative',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'end',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)'
                        }} />

                        <div style={{
                            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                            width: '50px', height: '50px', background: 'rgba(255,255,255,0.3)', backdropFilter: 'blur(4px)',
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Play fill="white" size={24} stroke="none" />
                        </div>

                        <div style={{ position: 'relative', padding: '20px', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <div>
                                <span style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px', color: 'white' }}>
                                    {vid.category}
                                </span>
                                <p style={{ fontWeight: 'bold', fontSize: '1.2rem', lineHeight: '1.2', marginTop: '8px', color: 'white' }}>
                                    {vid.title}
                                </p>
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)' }}>
                                1.2k views
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VideoFeed;

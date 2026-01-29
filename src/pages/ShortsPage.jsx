import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Play, Volume2, VolumeX } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import { KEYS } from '../services/api';

const CATEGORIES = [
    { id: 'all', label: 'For You', query: 'wellness shorts' },
    { id: 'gym', label: 'Gym Mod', query: 'gym workout motivation shorts' },
    { id: 'food', label: 'Healthy Eats', query: 'healthy recipes shorts' },
    { id: 'mental', label: 'Mindset', query: 'meditation stress relief shorts' }
];

const ShortsPage = () => {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState('all');
    const [videos, setVideos] = useState([]);
    const [playingId, setPlayingId] = useState(null);
    const [muted, setMuted] = useState(true); // Start muted to allow autoplay policy

    // Observer ref to track which video is in view
    const observer = useRef(null);
    const containerNode = useRef(null);

    // Fetch Videos based on Category
    useEffect(() => {
        const fetchShorts = async () => {
            const parentalSettings = JSON.parse(localStorage.getItem('parentalControls') || '{"enabled": false}');
            const category = CATEGORIES.find(c => c.id === activeCategory);
            let query = category ? category.query : 'wellness shorts';

            // Enhance query if Parental Controls are active
            if (parentalSettings.enabled) {
                query += " safe educational family friendly kids";
            }

            try {
                // Using YouTube Search API
                const res = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&videoDuration=short&maxResults=10&key=${KEYS.YOUTUBE_API_KEY}`);
                if (!res.ok) throw new Error('API Error');
                const data = await res.json();

                // Final safety filter on titles
                let filtered = data.items || [];
                if (parentalSettings.enabled) {
                    const badWords = ['blood', 'gore', 'sex', 'kill', 'suicide', 'drugs', 'adult', '18+'];
                    filtered = filtered.filter(v =>
                        !badWords.some(word => v.snippet.title.toLowerCase().includes(word))
                    );
                }

                setVideos(filtered);
            } catch (err) {
                console.warn("YouTube API failed, using mock data", err);
                setVideos(generateMockVideos());
            }
        };
        fetchShorts();
    }, [activeCategory]);

    // Intersection Observer for Auto-Play
    const containerRef = useCallback(node => {
        containerNode.current = node;
    }, []);

    useEffect(() => {
        const node = containerNode.current;
        if (!node) return;

        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const videoId = entry.target.dataset.videoid;
                    if (videoId) {
                        setPlayingId(videoId);
                    }
                }
            });
        }, {
            root: node,
            threshold: 0.6 // Video must be 60% visible to play
        });

        const updatedElements = node.querySelectorAll('.video-snap-item');
        updatedElements.forEach(el => observer.current.observe(el));

        return () => {
            if (observer.current) observer.current.disconnect();
        };
    }, [videos]);

    return (
        <PageTransition>
            <div style={{ position: 'relative', height: '100vh', background: 'black', overflow: 'hidden' }}>

                {/* Header Overlay */}
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50, padding: '16px', background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <button onClick={() => navigate(-1)} style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <ChevronLeft size={24} /> Back
                        </button>

                        <div style={{ textAlign: 'center' }}>
                            {JSON.parse(localStorage.getItem('parentalControls') || '{"enabled": false}').enabled && (
                                <div style={{
                                    background: 'var(--success)', color: 'black', fontSize: '0.7rem',
                                    fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px',
                                    marginBottom: '4px', display: 'inline-block'
                                }}>
                                    SAFE MODE ACTIVE
                                </div>
                            )}
                            {/* Categories */}
                            <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
                                {CATEGORIES.map(cat => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setActiveCategory(cat.id)}
                                        style={{
                                            color: activeCategory === cat.id ? 'white' : 'rgba(255,255,255,0.6)',
                                            fontWeight: activeCategory === cat.id ? 'bold' : 'normal',
                                            fontSize: '1rem',
                                            whiteSpace: 'nowrap',
                                            borderBottom: activeCategory === cat.id ? '2px solid white' : 'none',
                                            paddingBottom: '2px'
                                        }}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div style={{ width: '24px' }} />
                    </div>
                </div>

                {/* Scroll Container */}
                <div
                    ref={containerRef}
                    style={{
                        height: '100%',
                        overflowY: 'scroll',
                        scrollSnapType: 'y mandatory',
                        scrollBehavior: 'smooth'
                    }}
                >
                    {videos.map((vid, idx) => {
                        const videoId = typeof vid.id === 'string' ? vid.id : vid.id.videoId;
                        const isPlaying = playingId === videoId;

                        return (
                            <div
                                key={idx}
                                className="video-snap-item"
                                data-videoid={videoId}
                                style={{
                                    height: '100vh',
                                    width: '100%',
                                    scrollSnapAlign: 'start',
                                    position: 'relative',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: '#111'
                                }}
                            >
                                {isPlaying ? (
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=0&loop=1&playlist=${videoId}&modestbranding=1&mute=${muted ? 1 : 0}&playsinline=1`}
                                        title={vid.snippet?.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <>
                                        {/* Thumbnail / Placeholder */}
                                        {vid.snippet?.thumbnails?.high?.url && (
                                            <img
                                                src={vid.snippet.thumbnails.high.url}
                                                alt=""
                                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
                                            />
                                        )}
                                        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {/* Only show loader/icon if it SHOULD be playing but iframe loading lag */}
                                        </div>
                                    </>
                                )}

                                {/* Overlay Info */}
                                <div style={{
                                    position: 'absolute', bottom: 0, left: 0, right: 0,
                                    padding: '24px 16px 80px 16px', // Extra bottom padding for mobile gesture area
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
                                    pointerEvents: 'none' // Let clicks pass through to video/iframe if needed
                                }}>
                                    <h3 style={{ color: 'white', fontSize: '1.2rem', marginBottom: '8px', lineHeight: '1.4' }}>
                                        {vid.snippet?.title}
                                    </h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                                            {vid.snippet?.channelTitle?.charAt(0) || 'B'}
                                        </div>
                                        <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem' }}>
                                            {vid.snippet?.channelTitle || 'Balance AI'}
                                        </span>
                                    </div>
                                </div>

                                {/* Mute Toggle Overlay */}
                                <button
                                    onClick={(e) => { e.stopPropagation(); setMuted(!muted); }}
                                    style={{
                                        position: 'absolute', top: '50%', right: '16px', transform: 'translateY(-50%)',
                                        background: 'rgba(0,0,0,0.4)', borderRadius: '50%', padding: '12px',
                                        color: 'white', border: '1px solid rgba(255,255,255,0.2)',
                                        zIndex: 60, cursor: 'pointer'
                                    }}
                                >
                                    {muted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                                </button>

                            </div>
                        );
                    })}

                    {videos.length === 0 && (
                        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                            <p>Loading Shorts...</p>
                        </div>
                    )}
                </div>
            </div>
        </PageTransition>
    );
};

// Quick Mock Generator
const generateMockVideos = () => {
    const common = [
        { id: { videoId: '02E146z_J04' }, snippet: { title: "5 Min Bedtime Yoga", channelTitle: "Yoga With Adriene", thumbnails: { high: { url: "https://i.ytimg.com/vi/02E146z_J04/hqdefault.jpg" } } } },
        { id: { videoId: 'MIr3RsU_z_Q' }, snippet: { title: "Focus Meditation", channelTitle: "Headspace", thumbnails: { high: { url: "https://i.ytimg.com/vi/MIr3RsU_z_Q/hqdefault.jpg" } } } },
    ];
    // Return duplicates to ensure scrollability for demo
    return [...common, ...common, ...common];
};

export default ShortsPage;

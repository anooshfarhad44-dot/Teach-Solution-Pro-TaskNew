import React from 'react';

const accentColor = '#1F8F6A';
interface VideoSectionProps { }

const VideoSection: React.FC<VideoSectionProps> = () => {

    const backgroundStyle: React.CSSProperties = {
        backgroundColor: accentColor,
        backgroundImage: `repeating-linear-gradient(45deg, ${accentColor} 0, ${accentColor} 2px, rgba(255, 255, 255, 0.05) 2px, rgba(255, 255, 255, 0.05) 4px)`,
    };

    const handlePlayClick = () => {
        const message = document.getElementById('video-message');
        if (message) {
            message.textContent = 'Video playback initiated (Placeholder)';
            message.classList.remove('hidden');
            message.classList.add('opacity-100');

            setTimeout(() => {
                message.classList.remove('opacity-100');
                message.classList.add('hidden');
            }, 3000);
        }
    };

    return (
        <div
            className="relative min-h-[70vh] md:min-h-[85vh] px-4"
            style={backgroundStyle}
        >
            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 text-center text-white space-y-4 md:space-y-6 z-10 max-w-4xl">
                <div
                    className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase rounded-full"
                    style={{ backgroundColor: '#FFFFFF', color: '#1F8F6A' }}
                >
                    AMAZING EXPERIENCE
                </div>



                <h2 className="text-xl md:text-3xl font-extrabold leading-snug tracking-tight max-w-lg mx-auto">
                    Relax And Enjoy With Our <br className="hidden sm:block" /> Hotel & Resort
                </h2>
            </div>

            <div className="absolute inset-0 flex items-center justify-center z-10">
                <button
                    onClick={handlePlayClick}
                    className="relative w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-100 ring-2 ring-white ring-opacity-50"
                    aria-label="Play Video"
                >
                    <svg
                        className="w-5 h-5 md:w-6 md:h-6 text-gray-900"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        style={{ marginLeft: '4px' }}
                    >
                        <path d="M6 4l15 8-15 8z" />
                    </svg>
                </button>
            </div>

            <div
                id="video-message"
                className="hidden fixed bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-yellow-500 text-white rounded-lg shadow-xl opacity-0 transition-opacity duration-300"
            >
                Video playback initiated (Placeholder)
            </div>
        </div>
    );
};

export default VideoSection;

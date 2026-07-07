import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export function BackgroundVideo() {
  const videoRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.autoplay = true;
    video.loop = true;
    video.play();
  }, []);

  return (
    <div className={`order-last lg:order-none relative lg:absolute lg:inset-0 lg:z-0 overflow-hidden pointer-events-none w-full aspect-square md:aspect-video lg:aspect-auto lg:h-full ${theme === 'dark' ? 'bg-gray-900' : 'bg-primary'}`}>
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover object-right lg:object-right-bottom"
        style={{
          filter: theme === 'dark' 
            ? 'brightness(0.85) contrast(1.1) saturate(1.1) sharpness(1.2)' 
            : 'brightness(0.95) contrast(1.05) saturate(1.05) sharpness(1.1)',
          opacity: 0.55,
          transform: 'scale(1.02)',
          imageRendering: 'high-quality',
        }}
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4" type="video/mp4" />
      </video>
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: theme === 'dark' 
            ? 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.1) 50%, rgba(15,23,42,0.5) 100%)' 
            : 'none',
        }}
      />
    </div>
  );
}
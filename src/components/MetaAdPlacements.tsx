import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import feedAd from '@/assets/ai-work/ig-feed-suboxone.png.asset.json';
import reelMediCal from '@/assets/ai-work/reel-medi-cal.mp4.asset.json';
import reelMediCalPoster from '@/assets/ai-work/reel-medi-cal-poster.jpg.asset.json';
import reelScary from '@/assets/ai-work/reel-suboxone-scary.mp4.asset.json';
import reelScaryPoster from '@/assets/ai-work/reel-suboxone-scary-poster.jpg.asset.json';

export const META_FEED_AD = {
  src: feedAd.url,
  alt: 'Instagram feed ad from Akido Labs: Suboxone sound scary? Call now.',
  naturalSize: true,
};

const reels = [
  { src: reelMediCal.url, poster: reelMediCalPoster.url, label: 'Instagram Reels video ad: Is Suboxone treatment covered if I have Medi-Cal?' },
  { src: reelScary.url, poster: reelScaryPoster.url, label: 'Instagram Reels video ad: Suboxone sound scary?' },
];

const MEDIA_HEIGHT = 'h-[360px] lg:h-[400px]';
const CAPTION = 'mt-2 text-center text-xs font-medium text-[#040949]/70';

/** A vertical video ad in a plain phone frame. Plays only while it is on screen. */
const ReelVideo = ({ src, poster, label }: { src: string; poster: string; label: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted]);

  return (
    <figure className="shrink-0 snap-center">
      <div className={`relative ${MEDIA_HEIGHT} aspect-[9/16] rounded-[28px] bg-[#0b0d1a] p-1.5 shadow-md`}>
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          aria-label={label}
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full rounded-[22px] object-cover"
        />
        <button
          type="button"
          onClick={() => setMuted((value) => !value)}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          className="absolute bottom-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      <figcaption className={CAPTION}>Instagram Reels</figcaption>
    </figure>
  );
};

/** The Akido Recovery ads as they appeared on Meta: one feed ad and two Reels. */
const MetaAdPlacements = ({ onOpenImage }: { onOpenImage: (image: { src: string; alt: string; naturalSize?: boolean }) => void }) => (
  <div className="bg-[#f7f7f7] overflow-x-auto snap-x snap-mandatory">
    <div className="flex w-max mx-auto gap-4 md:gap-6 px-5 md:px-6 py-6">
      <figure className="shrink-0 snap-center">
        <button
          type="button"
          onClick={() => onOpenImage(META_FEED_AD)}
          aria-label={`View full-size: ${META_FEED_AD.alt}`}
          className="block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949]"
        >
          <img src={META_FEED_AD.src} alt={META_FEED_AD.alt} loading="lazy" className={`${MEDIA_HEIGHT} w-auto max-w-none object-contain`} />
        </button>
        <figcaption className={CAPTION}>Instagram feed</figcaption>
      </figure>
      {reels.map((reel) => (
        <ReelVideo key={reel.src} {...reel} />
      ))}
    </div>
  </div>
);

export default MetaAdPlacements;

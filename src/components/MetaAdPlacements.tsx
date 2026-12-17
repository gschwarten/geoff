import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import feedAd from '@/assets/ai-work/ig-feed-suboxone.png.asset.json';
import reelSunset from '@/assets/ai-work/reel-suboxone-scary-sunset.mp4.asset.json';
import reelSunsetPoster from '@/assets/ai-work/reel-suboxone-scary-sunset-poster.jpg.asset.json';
import reelSkyline from '@/assets/ai-work/reel-suboxone-scary.mp4.asset.json';
import reelSkylinePoster from '@/assets/ai-work/reel-suboxone-scary-poster.jpg.asset.json';

export const META_FEED_AD = {
  src: feedAd.url,
  alt: 'Instagram feed ad from Akido Labs: Suboxone sound scary? Call now.',
  naturalSize: true,
};

const reels = [
  { src: reelSunset.url, poster: reelSunsetPoster.url, label: 'Instagram Reels video ad: Suboxone sound scary? Sunset background.' },
  { src: reelSkyline.url, poster: reelSkylinePoster.url, label: 'Instagram Reels video ad: Suboxone sound scary? Skyline background.' },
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
const MetaAdPlacements = ({ onOpenImage }: { onOpenImage: (image: { src: string; alt: string; naturalSize?: boolean }) => void }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeftHint, setShowLeftHint] = useState(false);
  const [showRightHint, setShowRightHint] = useState(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const content = row.firstElementChild;
    const updateHints = () => {
      const maxScroll = row.scrollWidth - row.clientWidth;
      const hasOverflow = maxScroll > 1;
      setShowLeftHint(hasOverflow && row.scrollLeft > 4);
      setShowRightHint(hasOverflow && row.scrollLeft < maxScroll - 4);
    };
    const resizeObserver = new ResizeObserver(updateHints);
    resizeObserver.observe(row);
    if (content) resizeObserver.observe(content);
    row.addEventListener('scroll', updateHints, { passive: true });
    row.addEventListener('load', updateHints, true);
    updateHints();
    return () => {
      resizeObserver.disconnect();
      row.removeEventListener('scroll', updateHints);
      row.removeEventListener('load', updateHints, true);
    };
  }, []);

  const scrollAds = (direction: -1 | 1) => {
    const row = rowRef.current;
    if (!row) return;
    const firstItem = row.querySelector('figure');
    const content = row.firstElementChild;
    const gap = content ? parseFloat(window.getComputedStyle(content).gap) || 0 : 0;
    const itemWidth = firstItem?.getBoundingClientRect().width ?? row.clientWidth * 0.8;
    row.scrollBy({ left: direction * (itemWidth + gap), behavior: 'smooth' });
  };

  return (
    <div className="relative bg-[#f7f7f7]">
      <div ref={rowRef} className="overflow-x-auto snap-x snap-mandatory">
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
      {showLeftHint && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#f7f7f7] to-transparent md:hidden" />
          <button
            type="button"
            onClick={() => scrollAds(-1)}
            aria-label="Scroll ads left"
            className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#040949] shadow-md md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}
      {showRightHint && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#f7f7f7] to-transparent md:hidden" />
          <button
            type="button"
            onClick={() => scrollAds(1)}
            aria-label="Scroll ads right"
            className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#040949] shadow-md md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
};

export default MetaAdPlacements;

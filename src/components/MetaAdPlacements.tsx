import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Link as LinkIcon, MessageCircle, MoreHorizontal, Send, Volume2, VolumeX, X } from 'lucide-react';
import feedAd from '@/assets/ai-work/fb-feed-fentanyl.png.asset.json';
import avatar from '@/assets/ai-work/akido-avatar.png.asset.json';
import reelSunset from '@/assets/ai-work/reel-suboxone-scary-sunset.mp4.asset.json';
import reelSunsetPoster from '@/assets/ai-work/reel-suboxone-scary-sunset-poster.jpg.asset.json';
import reelSkyline from '@/assets/ai-work/reel-suboxone-scary.mp4.asset.json';
import reelSkylinePoster from '@/assets/ai-work/reel-suboxone-scary-poster.jpg.asset.json';

export const META_FEED_AD = {
  src: feedAd.url,
  alt: 'Facebook feed ad from Akido Labs: Ready to quit fentanyl? Call now.',
  naturalSize: true,
};

const reels = [
  { src: reelSunset.url, poster: reelSunsetPoster.url, label: 'Instagram Reels video ad: Suboxone sound scary? Sunset background.' },
  { src: reelSkyline.url, poster: reelSkylinePoster.url, label: 'Instagram Reels video ad: Suboxone sound scary? Skyline background.' },
];

const MEDIA_HEIGHT = 'h-[340px] md:h-[360px] lg:h-[400px]';
const CAPTION = 'mt-2 text-center text-xs font-medium text-[#040949]/70';
const SLIDE = 'w-full shrink-0 flex flex-col items-center snap-center snap-always md:w-auto md:block';

/** A vertical video ad in a plain phone frame. Plays only while it is on screen. */
const ReelVideo = ({ src, poster, label }: { src: string; poster: string; label: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const [muted, setMuted] = useState(true);
  // The call to action appears last, like an end card. It also shows when the video cannot play.
  const [showCta, setShowCta] = useState(false);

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
    const showProgress = () => {
      const hasDuration = Number.isFinite(video.duration) && video.duration > 0;
      if (!hasDuration) return;
      const played = video.currentTime / video.duration;
      if (progressRef.current) progressRef.current.style.width = `${played * 100}%`;
      setShowCta(played >= 0.8);
    };
    const showCtaOnFailure = () => setShowCta(true);
    video.addEventListener('timeupdate', showProgress);
    video.addEventListener('seeked', showProgress);
    video.addEventListener('error', showCtaOnFailure);
    if (video.error) showCtaOnFailure();
    return () => {
      observer.disconnect();
      video.removeEventListener('timeupdate', showProgress);
      video.removeEventListener('seeked', showProgress);
      video.removeEventListener('error', showCtaOnFailure);
    };
  }, []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted]);

  return (
    <figure className={SLIDE}>
      <div className={`${MEDIA_HEIGHT} aspect-[9/16] rounded-[28px] bg-[#0b0d1a] p-1.5 shadow-md`}>
        <div className="flex h-full flex-col overflow-hidden rounded-[22px] bg-black">
          <div className="relative min-h-0 flex-1">
            <video
              ref={videoRef}
              src={src}
              poster={poster}
              aria-label={label}
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
            {/* Story ad header and call to action, as the ad showed on Instagram. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/55 to-transparent px-2.5 pt-2.5 pb-8">
                <span className="block h-0.5 overflow-hidden rounded-full bg-white/40">
                  <span ref={progressRef} className="block h-full w-0 bg-white" />
                </span>
                <div className="mt-2.5 flex items-center gap-2 text-white">
                  <img src={avatar.url} alt="" className="h-7 w-7 shrink-0 rounded-full bg-white ring-1 ring-white" />
                  <p className="text-xs font-semibold leading-tight">Akido Labs</p>
                  <MoreHorizontal className="ml-auto h-4 w-4 shrink-0" />
                  <X className="h-4 w-4 shrink-0" />
                </div>
              </div>
              <span
                data-testid="reel-cta"
                className={`absolute bottom-11 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0b0d1a] shadow-sm transition-[opacity,transform] duration-300 ease-out ${showCta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
              >
                <LinkIcon className="h-3.5 w-3.5 text-[#3b82f6]" />
                Learn more
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMuted((value) => !value)}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>
          <div aria-hidden="true" data-testid="reel-footer" className="flex h-9 shrink-0 items-center justify-between bg-black px-3 text-white">
            <span className="text-[11px] font-medium">Ad</span>
            <span className="flex items-center gap-3">
              <Heart className="h-4 w-4" />
              <MessageCircle className="h-4 w-4" />
              <Send className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
      <figcaption className={CAPTION}>Instagram Reels</figcaption>
    </figure>
  );
};

/** The Akido Recovery ads as they appeared on Meta: one Facebook feed ad and two Instagram Reels. */
const MetaAdPlacements = ({ onOpenImage }: { onOpenImage: (image: { src: string; alt: string; naturalSize?: boolean }) => void }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeftHint, setShowLeftHint] = useState(false);
  const [showRightHint, setShowRightHint] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const content = row.firstElementChild;
    const updateHints = () => {
      const maxScroll = row.scrollWidth - row.clientWidth;
      const hasOverflow = maxScroll > 1;
      setActiveSlide(Math.max(0, Math.min(2, Math.round(row.scrollLeft / row.clientWidth))));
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
    const current = Math.round(row.scrollLeft / row.clientWidth);
    const next = Math.max(0, Math.min(2, current + direction));
    row.scrollTo({ left: next * row.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-[#f7f7f7]">
      <div ref={rowRef} data-testid="meta-ad-carousel" className="overflow-x-auto snap-x snap-mandatory">
        <div className="flex w-full md:w-max mx-auto md:gap-6 md:px-6 py-6">
          <figure className={SLIDE}>
            <button
              type="button"
              onClick={() => onOpenImage(META_FEED_AD)}
              aria-label={`View full-size: ${META_FEED_AD.alt}`}
              className={`block w-[calc(100%-112px)] md:w-auto ${MEDIA_HEIGHT} overflow-hidden rounded-xl bg-white pb-3 shadow-sm cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949]`}
            >
              <img src={META_FEED_AD.src} alt={META_FEED_AD.alt} loading="lazy" className="h-full w-full md:w-auto max-w-none object-contain" />
            </button>
            <figcaption className={CAPTION}>Facebook feed</figcaption>
          </figure>
          {reels.map((reel) => (
            <ReelVideo key={reel.src} {...reel} />
          ))}
        </div>
      </div>
      {showLeftHint && (
        <>
          <button
            type="button"
            onClick={() => scrollAds(-1)}
            aria-label="Scroll ads left"
            className="absolute left-2 top-[194px] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#040949] shadow-md md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}
      {showRightHint && (
        <>
          <button
            type="button"
            onClick={() => scrollAds(1)}
            aria-label="Scroll ads right"
            className="absolute right-2 top-[194px] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#040949] shadow-md md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}
      <div role="group" aria-label="Ad slides" className="flex justify-center gap-2 pb-5 md:hidden">
        {[0, 1, 2].map((index) => (
          <span key={index} role="img" aria-label={`Ad ${index + 1}${activeSlide === index ? ', current' : ''}`} className={`h-1.5 w-1.5 rounded-full ${activeSlide === index ? 'bg-[#040949]' : 'bg-[#040949]/25'}`} />
        ))}
      </div>
    </div>
  );
};

export default MetaAdPlacements;

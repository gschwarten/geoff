import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import recovery from '@/assets/ai-work/recovery-narrow.png.asset.json';
import MetaAdPlacements from '@/components/MetaAdPlacements';
import fieldCard from '@/assets/ai-work/card-la-trim.png.asset.json';
import brooklyn from '@/assets/ai-work/brooklyn-narrow-1610.png.asset.json';
import mediCal from '@/assets/ai-work/medi-cal.png.asset.json';

const PAGE_TITLE = 'Akido Labs case study | Geoff Schwarten';
const PAGE_DESCRIPTION =
  'Building an addiction treatment growth engine from zero: paid search, Meta, print, and landing pages built with AI.';
const CALENDLY_URL = 'https://calendly.com/geoff-schwarten/30min';

interface CaseImage {
  src: string;
  alt: string;
  /** How the image sits in its frame. Defaults to a crop of the top of the screenshot. */
  fit?: 'top' | 'ad' | 'contain';
  /** Frame colour behind an image that does not fill its frame. */
  background?: string;
  /** Small images enlarge to their own size instead of stretching to the lightbox width. */
  naturalSize?: boolean;
}

interface CaseCard {
  title: string;
  body: string;
  ai: string;
  images: CaseImage[];
}

const featured: CaseCard = {
  title: 'Paid search and landing pages',
  body: 'Google Ads across every high-intent search, from Suboxone and fentanyl treatment to detox and brand-name medications, each search intent with its own landing page. Expanded from LA County into Kern County and the Inland Empire, with Spanish-language pages.',
  ai: 'Research and landing page variants from a custom Claude Code skill. Campaigns built through the Google Ads API with bulk files generated in Claude. Every page reviewed against a health copy rubric encoded as an AI skill.',
  images: [{ src: recovery.url, alt: 'Akido Recovery addiction treatment landing page' }],
};

/** The Meta ads card shows its three ad placements through MetaAdPlacements, not images. */
const metaCard: CaseCard = {
  title: 'Testing into Message Angle and Format Fit',
  body: 'Static and video ads on Facebook and Instagram, testing angles head to head: medication fear ("Suboxone sound scary?") vs. readiness to quit fentanyl, each with a matching landing page.',
  ai: 'Angles, scripts, and copy drafted and pressure-tested with AI; video ads produced with AI tools; pages built in Lovable.',
  images: [],
};

const fieldCardCase: CaseCard = {
  title: 'Utilizing Health Workers and NPs in the Field',
  body: 'Cards handed out by community health workers and nurse practitioners in LA and Bakersfield, each region with its own phone line and QR code so every call traces back to where the card was handed out.',
  ai: 'Print-ready files designed and generated in code with Claude.',
  images: [{ src: fieldCard.url, alt: 'Akido Recovery LA field card with phone line and QR code', fit: 'contain', background: '#e7daf8' }],
};

const playbookCards: CaseCard[] = [
  {
    title: 'Akido Medical: Brooklyn clinic launch',
    body: 'Fast launch for a primary care clinic in Williamsburg plus telehealth across New York State, from clinician interviews to positioning to a live site and search campaigns.',
    ai: 'Site built in Lovable; keywords and ad copy generated in Claude Code.',
    images: [{ src: brooklyn.url, alt: 'Akido Medical Brooklyn primary care clinic landing page' }],
  },
  {
    title: 'Akido Care: Medi-Cal prototype',
    body: "Lead-capture pages to test which Medi-Cal populations respond before building a full intake process. A 30-second qualify form instead of a phone call, so tests don't depend on call center capacity.",
    ai: 'Variants generated and launched in parallel, so testing a new audience costs little.',
    images: [{ src: mediCal.url, alt: 'Akido Care Medi-Cal lead-capture prototype' }],
  },
];

interface FunnelStep {
  label: string;
  title: string;
  copy: string;
  ai?: string;
  visual: 'searches' | 'ads' | 'landing' | 'card' | 'outcomes';
}

const searches = [
  'suboxone near me',
  'fentanyl treatment',
  'how to quit fentanyl',
  'detox from home',
  'brixadi',
  'tratamiento de suboxone',
];

const funnelSteps: FunnelStep[] = [
  {
    label: 'Search',
    title: "People search when they're ready",
    copy: 'Google Ads across every high-intent search, each intent with its own ad group and landing page. Expanded from LA County into Kern County and the Inland Empire, with Spanish-language pages.',
    ai: 'Campaigns built through the Google Ads API with bulk files generated in Claude.',
    visual: 'searches',
  },
  {
    label: 'Ad',
    title: 'The ad meets them where they are',
    copy: 'Static and video ads on Facebook and Instagram, testing medication fear vs. readiness to quit fentanyl.',
    ai: 'Angles, scripts, and copy drafted and pressure-tested with AI.',
    visual: 'ads',
  },
  {
    label: 'Landing page',
    title: 'One page per intent, built to call',
    copy: 'Every page leads with the phone number and a same-day promise, written for someone deciding in the next five minutes.',
    ai: 'Research and page variants from a custom Claude Code skill; every page reviewed against a health copy rubric encoded as an AI skill.',
    visual: 'landing',
  },
  {
    label: 'Call',
    title: 'Every call traces back to its source',
    copy: 'Separate phone lines per channel and region, including field cards handed out by community health workers and nurse practitioners in LA and Bakersfield, so every call ties to the search, ad, or card that drove it.',
    ai: 'Print-ready card files designed and generated in code with Claude.',
    visual: 'card',
  },
  {
    label: 'Care',
    title: 'From first call to ongoing care',
    copy: 'Patients start medication fast and enroll in ongoing care management, not a one-time visit.',
    visual: 'outcomes',
  },
];

const outcomes = [
  'Hundreds of high-LTV Medi-Cal patients at our CAC target',
  '3 service lines launched on the same playbook',
  'Paid search, Meta, print, and landing pages built in-house with AI',
];

const fitClasses: Record<NonNullable<CaseImage['fit']>, string> = {
  top: 'object-cover object-top',
  ad: 'object-cover object-[center_20%]',
  contain: 'object-contain',
};

const AkidoCaseStudy = ({ variant = 'default' }: { variant?: 'default' | 'funnel' }) => {
  const [selectedImage, setSelectedImage] = useState<CaseImage | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  // Funnel layout: the current step is the last panel whose top has passed the upper part of the screen.
  useEffect(() => {
    if (variant !== 'funnel') return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = 0;
      stepRefs.current.forEach((panel, index) => {
        if (panel && panel.getBoundingClientRect().top <= line) current = index;
      });
      setActiveStep(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [variant]);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute('content') ?? null;
    document.title = PAGE_TITLE;
    description?.setAttribute('content', PAGE_DESCRIPTION);
    return () => {
      document.title = previousTitle;
      if (previousDescription !== null) description?.setAttribute('content', previousDescription);
    };
  }, []);

  const renderImages = (images: CaseImage[], frameClass: string, eager = false) => (
    <div
      className={`grid ${images.length === 2 ? 'grid-cols-2' : 'grid-cols-1'} items-center ${frameClass}`}
      style={{ backgroundColor: images[0].background }}
    >
      {images.map((image) => (
        <button
          key={image.src}
          type="button"
          onClick={() => setSelectedImage(image)}
          aria-label={`View full-size: ${image.alt}`}
          className={`relative block w-full min-w-0 overflow-hidden cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#040949] ${image.fit === 'ad' ? 'aspect-square' : 'h-full'}`}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading={eager ? 'eager' : 'lazy'}
            className={`absolute inset-0 w-full h-full ${fitClasses[image.fit ?? 'top']}`}
          />
        </button>
      ))}
    </div>
  );

  const renderText = (card: CaseCard) => (
    <>
      <h3 className="text-xl font-bold tracking-tight mb-2">{card.title}</h3>
      <p className="text-gray-600 leading-relaxed">{card.body}</p>
      <p className="text-sm text-gray-500 leading-relaxed mt-3">
        <span className="mr-2 text-[11px] font-semibold uppercase tracking-wider text-[#040949]/70">Built with AI</span>
        {card.ai}
      </p>
    </>
  );

  const renderAiLine = (text: string) => (
    <p className="text-sm text-gray-500 leading-relaxed">
      <span className="mr-2 text-[11px] font-semibold uppercase tracking-wider text-[#040949]/70">Built with AI</span>
      {text}
    </p>
  );

  const renderStepVisual = (step: FunnelStep) => {
    switch (step.visual) {
      case 'searches':
        return (
          <ul className="flex flex-wrap gap-2.5 bg-[#e8f3ff] px-5 md:px-6 py-6">
            {searches.map((query) => (
              <li key={query} className="inline-flex items-center gap-2 rounded-full border border-[#040949]/15 bg-white px-4 py-2 text-sm md:text-base shadow-sm">
                <Search className="h-4 w-4 text-[#040949]/50" aria-hidden="true" />
                {query}
              </li>
            ))}
          </ul>
        );
      case 'ads':
        return <MetaAdPlacements onOpenImage={setSelectedImage} />;
      case 'landing':
        return renderImages(featured.images, 'aspect-[16/10]');
      case 'card':
        return renderImages(fieldCardCase.images, 'aspect-[728/428]');
      case 'outcomes':
        return (
          <ul className="bg-[#040949] text-white px-5 md:px-6 divide-y divide-white/20">
            {outcomes.map((outcome) => (
              <li key={outcome} className="py-5 text-xl md:text-2xl font-bold leading-snug">{outcome}</li>
            ))}
          </ul>
        );
    }
  };

  const renderFunnel = () => (
    <section className="mb-12 md:mb-16">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">The engine: Akido Recovery</h2>
      <p className="text-lg leading-relaxed text-[#040949]/75 mb-6">
        Every piece of the path from search to care, built in-house.
      </p>

      <nav aria-label="Steps in the path" className="hidden md:block sticky top-[76px] z-30 -mx-6 px-6 py-4 mb-8 bg-[#accae5]/95 backdrop-blur-sm">
        <ol className="flex max-w-3xl mx-auto">
          {funnelSteps.map((step, index) => {
            const isCurrent = index === activeStep;
            return (
              <li key={step.label} className="relative flex-1 flex justify-center">
                {index > 0 && (
                  <span aria-hidden="true" className="absolute top-4 right-1/2 w-full h-px bg-[#040949]/40" />
                )}
                <button
                  type="button"
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => stepRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="relative flex flex-col items-center gap-1.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949] focus-visible:ring-offset-2 focus-visible:ring-offset-[#accae5]"
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#040949] text-sm font-bold transition-colors ${isCurrent ? 'bg-[#040949] text-white' : 'bg-[#accae5] text-[#040949]'}`}>
                    {index + 1}
                  </span>
                  <span className={`text-sm transition-opacity ${isCurrent ? 'font-bold' : 'font-medium opacity-70'}`}>{step.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      <ol className="max-w-3xl mx-auto">
        {funnelSteps.map((step, index) => (
          <li key={step.label}>
            {index > 0 && (
              <div aria-hidden="true" className="flex flex-col items-center text-[#040949]/60 py-1">
                <span className="h-8 w-px bg-current" />
                <ChevronDown className="h-4 w-4 -mt-2" />
              </div>
            )}
            <article
              ref={(element) => { stepRefs.current[index] = element; }}
              className="bg-white rounded-xl overflow-hidden scroll-mt-28 md:scroll-mt-44"
            >
              <div className="p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#040949]/70 mb-2">
                  Step {index + 1} <span className="sr-only">of {funnelSteps.length}</span>
                  <span aria-hidden="true" className="mx-1.5">/</span>
                  {step.label}
                </p>
                <h3 className="text-xl font-bold tracking-tight mb-2">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.copy}</p>
              </div>
              {renderStepVisual(step)}
              {step.ai && <div className="px-5 md:px-6 py-4">{renderAiLine(step.ai)}</div>}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );

  const renderGrid = (cards: CaseCard[]) => (
    <div className="grid md:grid-cols-2 gap-6">
      {cards.map((card) => (
        <article key={card.title} className="bg-white rounded-xl overflow-hidden">
          {renderImages(card.images, 'aspect-[16/10]')}
          <div className="p-5 md:p-6">{renderText(card)}</div>
        </article>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#accae5] text-[#040949]">
      <Navbar homeLinkPrefix="/" />
      <main className="max-w-6xl mx-auto px-6 pt-36 md:pt-44 pb-16 md:pb-24">
        <header className="mb-10 md:mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-3">Case study: Akido Labs · 2026</p>
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight md:leading-tight max-w-4xl mb-5">
            Building an addiction treatment growth engine from zero
          </h1>
          <p className="text-lg leading-relaxed text-[#040949]/75 max-w-3xl">
            Launching a presence and building the growth engine for a Medi-Cal addiction treatment service in Southern California. The project established growth channels, optimized patient acquisition conversion, and reused the growth playbook to prototype 2 additional services for the company.
          </p>
        </header>

        {variant === 'funnel' ? renderFunnel() : (<>
        <section aria-label="Outcomes" className="mb-12 md:mb-16">
          <ul className="grid md:grid-cols-3 gap-6 md:gap-8">
            {outcomes.map((outcome) => (
              <li key={outcome} className="border-t-2 border-[#040949] pt-4 text-xl md:text-2xl font-bold leading-snug">
                {outcome}
              </li>
            ))}
          </ul>
          <p className="text-sm text-[#040949]/75 mt-5">
            Each patient enrolled in ongoing care management, not a one-time visit.
          </p>
        </section>

        <section className="mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">The engine: Akido Recovery</h2>
          <article className="bg-white rounded-xl overflow-hidden grid md:grid-cols-[3fr_2fr] mb-6">
            {renderImages(featured.images, 'aspect-[16/10] md:aspect-auto md:min-h-[380px]', true)}
            <div className="p-5 md:p-8 self-center">{renderText(featured)}</div>
          </article>
          <article className="bg-white rounded-xl overflow-hidden mb-6">
            <MetaAdPlacements onOpenImage={setSelectedImage} />
            <div className="p-5 md:p-8 grid md:grid-cols-[3fr_2fr] gap-x-10 gap-y-3 items-start">
              <div>
                <h3 className="text-xl font-bold tracking-tight mb-2">{metaCard.title}</h3>
                <p className="text-gray-600 leading-relaxed">{metaCard.body}</p>
              </div>
              <div className="md:pt-9">{renderAiLine(metaCard.ai)}</div>
            </div>
          </article>
          <article className="bg-white rounded-xl overflow-hidden grid md:grid-cols-2">
            {renderImages(fieldCardCase.images, 'aspect-[728/428]')}
            <div className="p-5 md:p-8 self-center">{renderText(fieldCardCase)}</div>
          </article>
        </section>
        </>)}

        <section>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">The playbook, reused</h2>
          <p className="text-lg leading-relaxed text-[#040949]/75 mb-6">
            Once the engine worked, the same approach launched two new service lines.
          </p>
          {renderGrid(playbookCards)}
        </section>

        <section className="mt-14 md:mt-16 text-center">
          <p className="text-xl font-medium">Ready to build your growth engine?</p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#040949] text-white rounded-full px-6 py-3 font-medium hover:opacity-90 inline-flex items-center gap-2 mt-6"
          >
            Book 30 minutes
          </a>
        </section>
      </main>
      <Footer homeLinkPrefix="/" />

      <Dialog open={!!selectedImage} onOpenChange={(open) => { if (!open) setSelectedImage(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-[1200px] max-h-[90vh] overflow-auto rounded-lg p-6 pt-12" aria-describedby={undefined}>
          <DialogTitle className="sr-only">{selectedImage?.alt}</DialogTitle>
          {selectedImage && <img src={selectedImage.src} alt={selectedImage.alt} className={`h-auto object-contain rounded-md ${selectedImage.naturalSize ? 'max-w-full mx-auto' : 'w-full'}`} />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AkidoCaseStudy;

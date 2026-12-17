import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import recovery from '@/assets/ai-work/recovery-narrow.png.asset.json';
import suboxone from '@/assets/ai-work/fb-suboxone.png.asset.json';
import fentanyl from '@/assets/ai-work/fb-fentanyl.png.asset.json';
import fieldCard from '@/assets/ai-work/card-la.png.asset.json';
import brooklyn from '@/assets/ai-work/brooklyn-narrow.png.asset.json';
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

const engineCards: CaseCard[] = [
  {
    title: 'Meta ads',
    body: 'Two angles tested head to head: medication fear ("Suboxone sound scary?") vs. readiness ("Get help quitting fentanyl."), each with a matching landing page.',
    ai: 'Angles and copy drafted and pressure-tested with AI; pages built in Lovable.',
    images: [
      { src: suboxone.url, alt: 'Akido Recovery creative: Suboxone sound scary?', fit: 'ad', background: '#e7daf8' },
      { src: fentanyl.url, alt: 'Akido Recovery creative: Get help quitting fentanyl.', fit: 'ad', background: '#e7daf8' },
    ],
  },
  {
    title: 'Field cards',
    body: 'Cards for outreach staff in LA and Bakersfield, each region with its own phone line and QR code so every call traces back to where the card was handed out.',
    ai: 'Print-ready files designed and generated in code with Claude.',
    images: [{ src: fieldCard.url, alt: 'Akido Recovery LA outreach card with phone line and QR code', fit: 'contain', background: '#e7daf8' }],
  },
];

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

const AkidoCaseStudy = () => {
  const [selectedImage, setSelectedImage] = useState<CaseImage | null>(null);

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

  const renderImages = (card: CaseCard, frameClass: string, eager = false) => (
    <div
      className={`grid ${card.images.length === 2 ? 'grid-cols-2' : 'grid-cols-1'} items-center ${frameClass}`}
      style={{ backgroundColor: card.images[0].background }}
    >
      {card.images.map((image) => (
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

  const renderGrid = (cards: CaseCard[]) => (
    <div className="grid md:grid-cols-2 gap-6">
      {cards.map((card) => (
        <article key={card.title} className="bg-white rounded-xl overflow-hidden">
          {renderImages(card, 'aspect-[16/10]')}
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
          <p className="text-sm font-semibold uppercase tracking-widest mb-3">Case study</p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight md:leading-tight max-w-4xl mb-5">
            Akido Labs: Building an addiction treatment growth engine from zero
          </h1>
          <p className="text-lg leading-relaxed text-[#040949]/75 max-w-3xl">
            2026. Paid acquisition for a Medi-Cal addiction treatment service in Southern California, then the same playbook ported to two new service lines.
          </p>
        </header>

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
            {renderImages(featured, 'aspect-[16/10] md:aspect-auto md:min-h-[380px]', true)}
            <div className="p-5 md:p-8 self-center">{renderText(featured)}</div>
          </article>
          {renderGrid(engineCards)}
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">The playbook, reused</h2>
          <p className="text-lg leading-relaxed text-[#040949]/75 mb-6">
            Once the engine worked, the same approach launched two new service lines.
          </p>
          {renderGrid(playbookCards)}
        </section>

        <section className="mt-14 md:mt-16 text-center">
          <p className="text-xl font-medium">Happy to walk through any of this.</p>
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
          {selectedImage && <img src={selectedImage.src} alt={selectedImage.alt} className="w-full h-auto object-contain rounded-md" />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AkidoCaseStudy;

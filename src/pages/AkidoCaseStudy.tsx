import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import recovery from '@/assets/ai-work/recovery-tall.png.asset.json';
import MetaAdPlacements from '@/components/MetaAdPlacements';
import fieldCard from '@/assets/ai-work/card-la-trim.png.asset.json';
import brooklyn from '@/assets/ai-work/brooklyn-narrow-1610.png.asset.json';
import mediCal from '@/assets/ai-work/medi-cal.png.asset.json';

const PAGE_TITLE = 'Akido Labs case study | Geoff Schwarten';
const PAGE_DESCRIPTION =
  'Building an addiction treatment growth engine from zero: paid search, Meta, print, and landing pages.';
const CALENDLY_URL = 'https://calendly.com/geoff-schwarten/30min';

const impacts = [
  { value: '100s', label: 'Patients referred into ongoing care' },
  { value: '3', label: 'Southern California markets, grown from 2 zip codes' },
  { value: '2', label: 'Additional service line experiments, launched live' },
  { value: 'Met', label: 'CAC target met' },
];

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
  images: CaseImage[];
}

const featured: CaseCard = {
  title: 'Launched Presence & Scaled Paid Search',
  body: 'Started with research: a competitive scan, clinician interviews, call transcripts for the patient perspective, and a message house that shaped an on-brand site and every landing page headline. Then scaled Google Ads across high-intent searches, from Suboxone and fentanyl treatment to detox and brand-name medications, each with its own landing page. Expanded from LA County into Kern County and the Inland Empire, with Spanish-language pages.',
  images: [{ src: recovery.url, alt: 'Akido Recovery addiction treatment landing page' }],
};

/** The Meta ads card shows its three ad placements through MetaAdPlacements, not images. */
const metaCard: CaseCard = {
  title: 'Meta: Testing into Message Angle and Format Fit',
  body: 'Static and video ads on Facebook and Instagram, testing angles head to head: medication fear ("Suboxone sound scary?") vs. readiness to quit fentanyl, each with a matching landing page.',
  images: [],
};

const fieldCardCase: CaseCard = {
  title: 'Printed Cards: Utilizing Health Workers and NPs in the Field',
  body: 'Cards handed out by community health workers and nurse practitioners in LA and Bakersfield, each region with its own phone line and QR code so every call traces back to where the card was handed out.',
  images: [{ src: fieldCard.url, alt: 'Akido Recovery LA field card with phone line and QR code', fit: 'contain', background: '#e7daf8' }],
};

const playbookCards: CaseCard[] = [
  {
    title: 'Akido Medical: Brooklyn clinic launch',
    body: 'Fast launch for a primary care clinic in Williamsburg plus telehealth across New York State, from clinician interviews to positioning to a live site and search campaigns.',
    images: [{ src: brooklyn.url, alt: 'Akido Medical Brooklyn primary care clinic landing page' }],
  },
  {
    title: 'Akido Care: Medi-Cal prototype',
    body: "Lead-capture pages to test which Medi-Cal populations respond before building a full intake process. A 30-second qualify form instead of a phone call, so tests don't depend on call center capacity.",
    images: [{ src: mediCal.url, alt: 'Akido Care Medi-Cal lead-capture prototype' }],
  },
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
      <h3 className="text-xl font-bold tracking-tight mb-3">{card.title}</h3>
      <p className="text-gray-600 leading-relaxed">{card.body}</p>
    </>
  );

  const renderGrid = (cards: CaseCard[]) => (
    <div className="grid md:grid-cols-2 gap-8">
      {cards.map((card) => (
        <article key={card.title} className="bg-white rounded-xl overflow-hidden">
          {renderImages(card.images, 'aspect-[16/10]')}
          <div className="p-6 md:p-8">{renderText(card)}</div>
        </article>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#accae5] text-[#040949]">
      <Navbar homeLinkPrefix="/" />
      <main className="max-w-6xl mx-auto px-6 pt-36 md:pt-44 pb-16 md:pb-24">
        <header className="mb-20 md:mb-28">
          <p className="text-sm font-semibold uppercase tracking-widest mb-4">Case study: Akido Labs · 2026</p>
          <h1 className="text-2xl md:text-4xl font-bold tracking-tight md:leading-tight max-w-4xl mb-6">
            Building an addiction treatment growth engine from zero
          </h1>
          <p className="text-lg leading-[1.75] text-[#040949]/75 max-w-3xl">
            Launched and scaled patient acquisition for a Medi-Cal addiction treatment service in Southern California through paid channels, conversion rate optimization, and guerrilla marketing, then reused the playbook to prototype two more services.
          </p>
          <div className="mt-10 rounded-xl border border-[#040949]/10 bg-white px-6 py-6 md:px-8 md:py-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#040949]/60">The Impact</p>
            <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
              {impacts.map((impact) => (
                <div key={impact.value}>
                  <div className="text-2xl md:text-3xl font-semibold leading-tight text-[#3b6e96]">
                    {impact.value === 'Met' ? <Check role="img" aria-label="Met" strokeWidth={3} className="h-[30px] w-[30px] md:h-9 md:w-9" /> : impact.value}
                  </div>
                  <p className="mt-2 text-sm font-normal leading-snug text-[#040949]">{impact.label}</p>
                </div>
              ))}
            </div>
          </div>
        </header>

        <section className="mb-20 md:mb-28">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">The engine: Akido Recovery</h2>
          <article className="bg-white rounded-xl overflow-hidden grid md:grid-cols-[3fr_2fr] mb-8">
            {renderImages(featured.images, 'aspect-[4/5] md:aspect-auto md:min-h-[520px]', true)}
            <div className="p-6 md:p-10 self-center">{renderText(featured)}</div>
          </article>
          <article className="bg-white rounded-xl overflow-hidden mb-8">
            <MetaAdPlacements onOpenImage={setSelectedImage} />
            <div className="p-6 md:p-8 max-w-3xl">{renderText(metaCard)}</div>
          </article>
          <article className="bg-white rounded-xl overflow-hidden grid md:grid-cols-2">
            {renderImages(fieldCardCase.images, 'aspect-[728/428]')}
            <div className="p-6 md:p-10 self-center">{renderText(fieldCardCase)}</div>
          </article>
        </section>

        <section>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">The playbook, reused</h2>
          <p className="text-lg leading-relaxed text-[#040949]/75 mb-8">
            Once the engine worked, the same approach launched two new service lines.
          </p>
          {renderGrid(playbookCards)}
        </section>

        <section className="mt-20 md:mt-28 text-center">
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

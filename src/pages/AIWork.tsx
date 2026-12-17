import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { useNoIndex } from '@/hooks/use-noindex';
import recovery from '@/assets/ai-work/recovery.png.asset.json';
import suboxone from '@/assets/ai-work/fb-suboxone.png.asset.json';
import fentanyl from '@/assets/ai-work/fb-fentanyl.png.asset.json';
import fieldCard from '@/assets/ai-work/card-la.png.asset.json';
import brooklyn from '@/assets/ai-work/brooklyn.png.asset.json';
import mediCal from '@/assets/ai-work/medi-cal.png.asset.json';

const projects = [
  {
    title: 'Akido Recovery: addiction treatment acquisition',
    images: [{ src: recovery.url, alt: 'Akido Recovery addiction treatment landing page' }],
    what: 'Search and landing pages that connect people to same-day medication for opioid, alcohol, and stimulant use across Southern California.',
    how: [
      'Competitive research and messaging with a custom Claude Code skill that builds a research board and landing page variants.',
      'Google Ads built and managed through the API, with bulk Editor files generated in Claude.',
      'Every page reviewed against a health copywriting rubric I encoded as an AI skill.',
    ],
  },
  {
    title: 'Akido Recovery: Meta ads',
    images: [
      { src: suboxone.url, alt: 'Akido Recovery creative: Suboxone sound scary?' },
      { src: fentanyl.url, alt: 'Akido Recovery creative: Get help quitting fentanyl.' },
    ],
    what: 'Two creative angles tested against each other: medication fear ("Suboxone sound scary?") vs. readiness ("Get help quitting fentanyl.").',
    how: [
      'Angles and copy variants drafted and pressure-tested with AI.',
      'A matching landing page per angle, built in Lovable.',
    ],
  },
  {
    title: 'Akido Recovery: field cards',
    images: [{ src: fieldCard.url, alt: 'Akido Recovery LA outreach card with phone line and QR code' }],
    what: 'Cards handed out by outreach staff in LA and Bakersfield, each region with its own phone line and QR code so calls trace back to where the card came from.',
    how: ['Designed and generated the print-ready files in code with Claude, including the color conversion for the printer.'],
  },
  {
    title: 'Akido Medical: Brooklyn clinic launch',
    images: [{ src: brooklyn.url, alt: 'Akido Medical Brooklyn primary care clinic landing page' }],
    what: 'A fast launch for a primary care clinic in Williamsburg, plus telehealth across New York State.',
    how: [
      'Went from clinician interviews to positioning to a live site in Lovable.',
      'Search campaign keywords and ad copy generated in Claude Code.',
    ],
  },
  {
    title: 'Akido Care: Medi-Cal prototype',
    images: [{ src: mediCal.url, alt: 'Akido Care Medi-Cal lead-capture prototype' }],
    what: 'A lightweight lead-capture page to test which Medi-Cal populations respond before building a full intake process.',
    how: [
      'Variants generated and launched in parallel, so testing a new audience costs little.',
      "Conversion is a 30-second qualify form, not a phone call, so the test doesn't depend on call center capacity.",
    ],
  },
];

const AIWork = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  useNoIndex();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Things I've built with AI | Geoff Schwarten";
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <div className="min-h-screen bg-[#accae5] text-[#040949]">
      <Navbar homeLinkPrefix="/" />
      <main className="max-w-6xl mx-auto px-6 pt-28 md:pt-28 pb-16 md:pb-24">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">Things I've built with AI.</h1>
          <p className="text-lg leading-relaxed text-[#040949]/75">
            Growth work from 2026, mostly in healthcare. Each one pairs what shipped with how AI got it there.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <article key={project.title} className={`grid gap-6 bg-white rounded-xl p-6 md:p-8 ${index === 0 ? 'md:col-span-2 md:grid-cols-[3fr_2fr] md:gap-8 items-center' : 'grid-cols-1 content-start'}`}>
              <div className={`grid gap-3 ${project.images.length === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {project.images.map((image) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View full-size: ${image.alt}`}
                    className="w-full min-w-0 flex items-center justify-center rounded-lg bg-gray-50 p-3 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#040949] focus-visible:ring-offset-4"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className={`w-full h-auto object-contain rounded-md ${index === 0 ? 'max-h-[420px]' : 'h-[260px] md:h-[300px]'}`}
                    />
                  </button>
                ))}
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight mb-5">{project.title}</h2>
                <p className="text-gray-600 leading-relaxed mb-5"><span className="font-semibold text-[#040949]">What it is: </span>{project.what}</p>
                <h3 className="font-semibold mb-2">How I built it</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-600 leading-relaxed">
                  {project.how.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-16 md:mt-20 text-center">
          <p className="text-xl font-medium">Happy to walk through any of these.</p>
          <a
            href="https://calendly.com/geoff-schwarten/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#040949] text-white rounded-full px-6 py-3 font-medium hover:opacity-90 inline-flex items-center gap-2 mt-8"
          >
            Let's find your growth formula <span aria-hidden="true">→</span>
          </a>
          <p className="text-sm text-gray-600 mt-2">30 minutes. No prep needed.</p>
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

export default AIWork;
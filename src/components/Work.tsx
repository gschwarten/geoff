import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import akidoRecovery from '@/assets/akido-suboxone.png';
import wonderschoolDashboard from '@/assets/wonderschool-dashboard.png';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, X, Filter, ChevronDown, ChevronUp, HeartPulse, ArrowRight } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import KnifeScroll from '@/components/KnifeScroll';
import { Link } from 'react-router-dom';

interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl?: string;
  link: string;
  isGif?: boolean;
  fullWidth?: boolean;
  /** In-site case study this card opens instead of its outside link. */
  caseStudyLink?: string;
}

interface WorkProps {
  variant?: 'default' | 'zipline';
  pinProjects?: string[];
  /** Points the Help Line card at the Akido Labs case study. Home page only. */
  linkToCaseStudy?: boolean;
}

const Work: React.FC<WorkProps> = ({ variant = 'default', pinProjects, linkToCaseStudy = false }) => {
  const isZipline = variant === 'zipline';

  const wonderschoolProject: Project = isZipline ? {
    title: 'Growing a Marketplace Through Government Partners',
    description: 'Built web products and ran marketing campaigns on behalf of government partners, including the States of New Mexico and Florida, launching white-labeled sites on each partner\'s brand and owning their outcomes and KPIs.\n\nThe partner brought the audience and the brand trust. The work was converting that into enrollments, through programmatic SEO, high-intent landing pages, and email and SMS lifecycle across both partner-branded and Wonderschool-branded surfaces.\n\nIncreased tour acceptance over 10x through lifecycle optimization, signup friction reduction, and a structured experimentation program spanning product, engineering, and marketing.',
    tags: ['Partner Marketing', 'Partnerships', 'Government Partners', 'Product Growth', 'Programmatic SEO', 'Lifecycle Marketing', 'Conversion Rate Optimization', 'Experimentation', 'Marketplace', 'E-commerce Growth/Product Management'],
    imageUrl: wonderschoolDashboard,
    link: 'https://www.wonderschool.com/',
    isGif: false
  } : {
    title: 'Improving Engagement in a Childcare Marketplace',
    description: 'Led cross-functional growth across product, marketing, and engineering to increase parent engagement and tour conversion.\n\nBuilt and operationalized an experimentation system connecting paid acquisition, SEO, CRM, and marketplace flows.\n\nIncreased tour acceptance over 10x through email and SMS lifecycle optimization, signup friction reduction, and high-intent landing pages.',
    tags: ['Product Growth', 'Growth Strategy', 'Performance Marketing', 'Conversion Rate Optimization', 'Lifecycle Marketing', 'SEO', 'Experimentation', 'Marketplace', 'CRM', 'E-commerce Growth/Product Management'],
    imageUrl: wonderschoolDashboard,
    link: 'https://www.wonderschool.com/',
    isGif: false
  };

  const projects: Project[] = [{
    title: 'Launching a Substance Use Disorder Help Line',
    description: 'Built the digital patient acquisition engine from scratch for a fentanyl-focused treatment line within a regulated healthcare environment.\n\nVibe-coded the site, launched Google and Meta campaigns, and used intake and call data to track the full funnel, pinpoint drop-off, and prioritize fixes.\n\nContinually reduced cost per call while increasing volume, proving the model could sustainably acquire patients.',
    tags: ['0→1', 'Healthcare', 'Performance Marketing', 'Compliance', 'Google Ads', 'Conversion Rate Optimization', 'UX', 'Analytics', 'Growth Strategy', 'Funnel Analysis', 'Product Growth', 'Vibe Coding'],
    imageUrl: akidoRecovery,
    link: 'https://akidorecovery.com',
    caseStudyLink: linkToCaseStudy ? '/work/akido' : undefined,
    isGif: false
  }, {
    title: 'Scaling a Learning Business from Scratch',
    description: 'As the first marketing hire, I helped IDEO U grow from an idea into a thriving learning business with nearly 100K B2C and B2B customers. I built and optimized growth channels—paid search, paid social, SEO, lifecycle marketing, and CRO—while leading a team to scale efforts. Experimentation and data-driven insights were key to identifying and unlocking the repeatable growth formula.',
    tags: ['0→1', 'Growth Strategy', 'Performance Marketing', 'SEO', 'Conversion Rate Optimization', 'Lifecycle Marketing', 'Demand Generation', 'E-commerce Growth/Product Management', 'Product Growth'],
    imageUrl: '/lovable-uploads/IDEO_U.jpg',
    link: 'https://www.ideou.com/'
  }, {
    title: 'Ecommerce: Reinventing a Social Enterprise',
    description: 'As the first marketing hire for a fast-growing for-profit social enterprise, I built a team and led marketing initiatives, including a corporate rebranding, e-commerce website launch, email lifecycle marketing, paid search, SEO, social media, content marketing, partnerships, and PR. Grew business unit customer base 10x to over 200k customers in two years, attracting Series A investment.',
    tags: ['0→1', 'Performance Marketing', 'Marketing Strategy', 'Branding', 'Paid Search', 'Lifecycle Marketing', 'SEO', 'PR', 'Event Marketing', 'Partnerships', 'E-commerce Growth/Product Management', 'Product Growth'],
    imageUrl: '/lovable-uploads/better-world-books-screeshot2.jpg',
    link: 'http://www.betterworldbooks.com'
}, wonderschoolProject, {
    title: 'Launching a New Offer Aligned with Market Demand',
    description: 'Leveraging high-intent search queries and emerging trends in online learning, I designed and launched an experimental certificate program that combined multiple courses. The experiment—powered by an Unbounce landing page, lifecycle marketing, paid search, and social media—delivered outsized results, doubling AOV and retention overnight. I iterated on the experiment to develop a scalable product offering and marketing playbook, driving growth until it reached 40% of business unit revenue.',
    tags: ['Product Growth', 'Lifecycle Marketing', 'Analytics', 'Experimentation', 'Growth Strategy', 'Paid Search'],
    imageUrl: '/lovable-uploads/cert3.png',
    link: 'https://www.ideou.com/',
    isGif: false
  }, {
    title: 'Customer Acquisition for In-Person + Mobile Personal Training',
    description: 'Led customer acquisition and growth efforts for a two-sided marketplace that made personal training more affordable and accessible by combining in-person sessions with app-assigned workouts. Helped 5x the customer base through new channel expansion, paid search, event marketing, and strategic partnerships.',
    tags: ['0→1', 'Performance Marketing', 'Customer Acquisition', 'Growth Marketing', 'Two-Sided Marketplace', 'Paid Search', 'Event Marketing', 'Partnerships', 'Health', 'Fitness Tech', 'Product Growth'],
    imageUrl: '/lovable-uploads/gain-trainer.jpg',
    link: '#'
  }, {
    title: 'Building a Brand, Content, and Lead Gen Engine',
    description: 'Launched and scaled a content marketing and lead generation engine, driving a peak of 75K qualified leads and 1M podcast downloads annually. The webcast and podcast program "leads with learning" helping cultivate an appetite for personal growth and learning. In addition to lead generation, the program drives seven figure revenue and acts as a engine for SEO, lifecycle, and social media content.',
    tags: ['Content Strategy', 'Podcast Marketing', 'Webinars', 'Growth Marketing', 'Audience Expansion'],
    imageUrl: '/lovable-uploads/Creative-Confidence-Podcast.jpg',
    link: 'https://www.ideou.com/pages/creative-confidence-podcast'
  }, {
    title: 'Removing Barriers to Healthy Meal Access for Seniors',
    description: 'I worked with Healthrageous to identify and eliminate conversion friction in the sign-up process for healthy meal programs targeting seniors. By analyzing drop-off points in the user journey, I uncovered key insights that led to improved messaging, streamlined onboarding, and a smoother experience for older adults, ultimately increasing engagement and access.',
    tags: ['Conversion Rate Optimization', 'UX', 'Analytics', 'Growth Strategy', 'Data Analysis', 'Health', 'Health Tech', 'Healthplan Member Marketing', 'Direct Mail', 'Product Growth'],
    imageUrl: '/lovable-uploads/healthrageous.png',
    link: 'https://madeeasymeals.com/',
    isGif: false
  }, {
    title: 'Growing a Mental Health Innovation Summit',
    description: 'For the 2025 Rapid Acting Mental Health Treatment Summit in San Francisco, I took on the growth work: securing the venue, refining sponsorship packages, driving outreach, building the digital presence, and connecting health entrepreneurs with investors. I have stayed on as a hands-on volunteer for the summits since.',
    tags: ['Event Marketing', 'Content Marketing', 'Social Media', 'Partnerships', 'Health Tech', 'Mental Health'],
    imageUrl: '/lovable-uploads/RAMHT.png',
    link: 'https://www.rapidmentalhealth.com/',
    isGif: false
  }];

  const orderedProjects: Project[] = (() => {
    if (!pinProjects || pinProjects.length === 0) return projects;
    const pinned = pinProjects
      .map((t) => projects.find((p) => p.title === t))
      .filter(Boolean) as Project[];
    const rest = projects.filter((p) => !pinProjects.includes(p.title));
    return [...pinned, ...rest];
  })();

  const [allTags, setAllTags] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
  const [isOpen, setIsOpen] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);

  useEffect(() => {
    const tags = new Set<string>();
    orderedProjects.forEach(project => {
      project.tags.forEach(tag => tags.add(tag));
    });
    const sorted = Array.from(tags).sort();
    setAllTags(sorted.includes('0→1') ? ['0→1', ...sorted.filter(tag => tag !== '0→1')] : sorted);
  }, []);

  useEffect(() => {
    if (selectedTags.length === 0) {
      setFilteredProjects(orderedProjects);
    } else {
      const filtered = orderedProjects.filter(project => selectedTags.some(tag => project.tags.includes(tag)));
      setFilteredProjects(filtered);
    }
  }, [selectedTags]);

  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !linkToCaseStudy) return;
    const blocks = Array.from(grid.querySelectorAll<HTMLElement>('[data-work-skills]'));
    const alignSkills = () => {
      const desktop = window.matchMedia('(min-width: 768px)').matches;
      const rows = new Map<number, HTMLElement[]>();
      blocks.forEach(block => {
        const top = block.parentElement!.parentElement!.parentElement!.offsetTop;
        rows.set(top, [...(rows.get(top) || []), block]);
      });
      rows.forEach(row => {
        const height = Math.max(...row.map(block => block.firstElementChild!.getBoundingClientRect().height)) + 20;
        row.forEach(block => { block.style.minHeight = desktop ? `${height}px` : ''; });
      });
    };
    const observer = new ResizeObserver(alignSkills);
    observer.observe(grid);
    blocks.forEach(block => observer.observe(block.firstElementChild!));
    alignSkills();
    return () => observer.disconnect();
  }, [filteredProjects, linkToCaseStudy]);

  const handleTagClick = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const clearFilters = () => {
    setSelectedTags([]);
  };

  const getDisplayedTags = () => {
    if (showAllTags) return allTags;
    return allTags.slice(0, 8);
  };

  return <section id="work" className="bg-[#e8f3ff] py-8 md:py-12">
      <div className="section-container">
        <KnifeScroll />
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">0→1 Builder &amp; Operator</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-4">Expert player-coach who builds growth engines from scratch.</p>
        </div>

        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="mb-8 space-y-2">
          <div className="flex items-center justify-between">
            <CollapsibleTrigger className="flex items-center hover:text-blue-600">
              <Filter className="h-5 w-5 mr-2" />
              <span className="text-lg font-medium text-gray-500">Filter by skills & expertise</span>
              {isOpen ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
            </CollapsibleTrigger>
            {selectedTags.length > 0 && <button onClick={clearFilters} className="text-sm text-blue-600 hover:text-blue-800 flex items-center">
                <X className="h-4 w-4 mr-1" /> Clear filters
              </button>}
          </div>

          <CollapsibleContent className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {getDisplayedTags().map(tag => <Badge key={tag} variant={selectedTags.includes(tag) ? "default" : "secondary"} className="cursor-pointer hover:opacity-80 transition-opacity" onClick={() => handleTagClick(tag)}>
                  {tag}
                </Badge>)}
            </div>
            {allTags.length > 8 && <button onClick={() => setShowAllTags(!showAllTags)} className="text-sm text-blue-600 hover:text-blue-800">
                {showAllTags ? 'Show less' : `Show ${allTags.length - 8} more tags`}
              </button>}
          </CollapsibleContent>
        </Collapsible>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
          {filteredProjects.length > 0 ? filteredProjects.map((project, index) => <Card key={index} className={`${linkToCaseStudy ? 'h-full flex flex-col' : ''} overflow-hidden transition-all hover:shadow-lg ${project.fullWidth ? 'md:col-span-2' : ''}`}>
                <div className={`${linkToCaseStudy ? 'flex-1 flex flex-col' : ''} ${project.fullWidth ? 'flex flex-col md:flex-row' : ''}`}>
                  <div className={`${project.fullWidth ? 'md:w-1/2' : ''} ${linkToCaseStudy ? 'shrink-0' : ''} aspect-video relative overflow-hidden`}>
                    {project.imageUrl ? (project.caseStudyLink ? <Link to={project.caseStudyLink} className="absolute inset-0 block" aria-label={`Read the case study: ${project.title}`}>
                        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                      </Link> : <div className="absolute inset-0">
                        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
                      </div>) : <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <span className="text-gray-400 text-lg">Project Image</span>
                      </div>}
                    {!project.fullWidth && <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          {project.caseStudyLink ? <Link to={project.caseStudyLink} className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors" aria-label={`View ${project.title}`}>
                            <ExternalLink className="h-5 w-5" />
                          </Link> : <a href={project.link} className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors" aria-label={`View ${project.title}`}>
                            <ExternalLink className="h-5 w-5" />
                          </a>}
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Visit project</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>}
                  </div>
                  <CardContent className={`p-6 ${linkToCaseStudy ? 'pb-8 flex-1 flex flex-col' : ''} ${project.fullWidth ? 'md:w-1/2 flex flex-col justify-center' : ''}`}>
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                      {project.fullWidth && <a href={project.link} className="ml-3 mt-1 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors" aria-label={`View ${project.title}`}>
                        <ExternalLink className="h-5 w-5" />
                      </a>}
                    </div>
                    <p className="text-gray-600 whitespace-pre-line">{project.description}</p>
                    {project.caseStudyLink && <Link to={project.caseStudyLink} className="mt-4 self-start inline-flex items-center gap-1.5 font-medium text-[#040949] hover:underline">Read case study <ArrowRight className="h-4 w-4" /></Link>}
                    <div data-work-skills className={linkToCaseStudy ? 'pt-2 md:pt-5 mt-auto' : 'mt-2'}>
                      <div className="border-t border-[#040949]/10 pt-3">
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#040949]/55 mb-2">Skills &amp; expertise</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => <Badge key={tagIndex} variant={selectedTags.includes(tag) ? "default" : "secondary"} className="cursor-pointer" onClick={() => handleTagClick(tag)}>
                            {tag}
                          </Badge>)}
                      </div>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>) : <div className="col-span-2 text-center py-12">
              <p className="text-gray-500">No projects match your selected filters.</p>
              <button onClick={clearFilters} className="mt-2 text-blue-600 hover:text-blue-800">
                Clear filters
              </button>
            </div>}
        </div>
      </div>
    </section>;
};

export default Work;

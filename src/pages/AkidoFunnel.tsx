import { useNoIndex } from '@/hooks/use-noindex';
import AkidoCaseStudy from './AkidoCaseStudy';

/** Alternate layout of the Akido Labs case study, for comparison. Not indexed or linked. */
const AkidoFunnel = () => {
  useNoIndex();
  return <AkidoCaseStudy variant="funnel" />;
};

export default AkidoFunnel;

import CaseStudyPage, { caseStudyMetadata } from '@/components/CaseStudyPage';
import { getCaseStudy } from '@/lib/case-studies';

const caseStudy = getCaseStudy('distributed-rate-limiter')!;
export const metadata = caseStudyMetadata(caseStudy);

export default function DistributedRateLimiterPage() {
  return <CaseStudyPage caseStudy={caseStudy} />;
}

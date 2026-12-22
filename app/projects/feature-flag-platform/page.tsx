import CaseStudyPage, { caseStudyMetadata } from '@/components/CaseStudyPage';
import { getCaseStudy } from '@/lib/case-studies';

const caseStudy = getCaseStudy('feature-flag-platform')!;
export const metadata = caseStudyMetadata(caseStudy);

export default function FeatureFlagPlatformPage() {
  return <CaseStudyPage caseStudy={caseStudy} />;
}

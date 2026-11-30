import type { TopicInput } from './types';
import { whatIsId } from './p1/what-is-id';
import { adultLearning } from './p1/adult-learning';
import { blooms } from './p1/blooms';
import { smartObjectives } from './p1/smart-objectives';
import { whatIsTna } from './p2/tna';
import { performanceGap } from './p2/tna';
import { rootCause, stakeholderInterviews } from './p2/rootcause-interviews';
import { amIntroduction } from './p3/am-introduction';
import { amPracticeActivities } from './p3/am-practice-activities';
import { sdBlendedLearning } from './p4/sd-blended-learning';
import { sdScenarioBased } from './p4/sd-scenario-based';
import { modJobAids } from './p5/mod-job-aids';
import { modScormXapi } from './p5/mod-scorm-xapi';
import { docIdd } from './p6/doc-idd';
import { pmEstimation } from './p7/pm-estimation';
import { pmScopeCreep } from './p7/pm-scope-creep';
import { koKickoff } from './p8/ko-kickoff';
import { smeInterviews } from './p9/sme-interviews';
import { evKirkpatrick } from './p10/ev-kirkpatrick';
import { evRoi } from './p10/ev-roi';
import { srConsulting } from './p11/sr-consulting';
import { ldDelegation } from './p12/ld-delegation';
import { ldFeedback } from './p12/ld-feedback';

export const TOPICS: TopicInput[] = [
  whatIsId,
  adultLearning,
  blooms,
  smartObjectives,
  whatIsTna,
  performanceGap,
  rootCause,
  stakeholderInterviews,
  amIntroduction,
  amPracticeActivities,
  sdBlendedLearning,
  sdScenarioBased,
  modJobAids,
  modScormXapi,
  docIdd,
  pmEstimation,
  pmScopeCreep,
  koKickoff,
  smeInterviews,
  evKirkpatrick,
  evRoi,
  srConsulting,
  ldDelegation,
  ldFeedback,
];

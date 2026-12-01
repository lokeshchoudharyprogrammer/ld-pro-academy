import type { TopicInput } from './types';
import { whatIsId } from './p1/what-is-id';
import { adultLearning } from './p1/adult-learning';
import { blooms } from './p1/blooms';
import { smartObjectives } from './p1/smart-objectives';
import { whatIsTna } from './p2/tna';
import { performanceGap } from './p2/tna';
import { rootCause, stakeholderInterviews } from './p2/rootcause-interviews';
import { amIntroduction } from './p3/am-introduction';
import { amBusinessGoals } from './p3/am-business-goals';
import { amBusinessOutcomes } from './p3/am-business-outcomes';
import { amBehaviors } from './p3/am-behaviors';
import { amReasonsBehindBehavior } from './p3/am-reasons-behind-behavior';
import { amPracticeActivities } from './p3/am-practice-activities';
import { amNecessaryInformation } from './p3/am-necessary-information';
import { amEliminatingContent } from './p3/am-eliminating-content';
import { amMappingActions } from './p3/am-mapping-actions';
import { amMeasuringBehavior } from './p3/am-measuring-behavior';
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
import { roleOfId } from './p1/role-of-id';
import { idVsLxd } from './p1/id-vs-lxd';
import { andragogy } from './p1/andragogy';
import { pedagogy } from './p1/pedagogy';
import { learningTheories } from './p1/learning-theories';
import { behaviorism } from './p1/behaviorism';
import { cognitivism } from './p1/cognitivism';
import { constructivism } from './p1/constructivism';
import { experientialLearning } from './p1/experiential-learning';
import { learningObjectives } from './p1/learning-objectives';
import { competencyBased } from './p1/competency-based';
import { learningOutcomes } from './p1/learning-outcomes';
import { ksa } from './p1/ksa';
import { learningTransfer } from './p1/learning-transfer';
import { learnerPersonas } from './p1/learner-personas';
import { journeyMapping } from './p1/journey-mapping';

export const TOPICS: TopicInput[] = [
  journeyMapping,
  learnerPersonas,
  learningTransfer,
  ksa,
  learningOutcomes,
  competencyBased,
  learningObjectives,
  experientialLearning,
  constructivism,
  cognitivism,
  behaviorism,
  learningTheories,
  pedagogy,
  andragogy,
  idVsLxd,
  roleOfId,
  whatIsId,
  adultLearning,
  blooms,
  smartObjectives,
  whatIsTna,
  performanceGap,
  rootCause,
  stakeholderInterviews,
  amIntroduction,
  amBusinessGoals,
  amBusinessOutcomes,
  amBehaviors,
  amReasonsBehindBehavior,
  amPracticeActivities,
  amNecessaryInformation,
  amEliminatingContent,
  amMappingActions,
  amMeasuringBehavior,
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

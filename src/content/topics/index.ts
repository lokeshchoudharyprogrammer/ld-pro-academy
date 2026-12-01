import type { TopicInput } from './types';
import { whatIsId } from './p1/what-is-id';
import { adultLearning } from './p1/adult-learning';
import { blooms } from './p1/blooms';
import { smartObjectives } from './p1/smart-objectives';
import { whatIsTna } from './p2/tna';
import { performanceGap } from './p2/tna';
import { rootCause, stakeholderInterviews } from './p2/rootcause-interviews';
import { businessNeeds } from './p2/business-needs';
import { organizationalAnalysis } from './p2/organizational-analysis';
import { taskAnalysis } from './p2/task-analysis';
import { personAnalysis } from './p2/person-analysis';
import { knowledgeVsSkill } from './p2/knowledge-vs-skill';
import { environmentalBarriers } from './p2/environmental-barriers';
import { performanceConsulting } from './p2/performance-consulting';
import { employeeSurveys } from './p2/employee-surveys';
import { focusGroups } from './p2/focus-groups';
import { observation } from './p2/observation';
import { documentAnalysis } from './p2/document-analysis';
import { competencyMapping } from './p2/competency-mapping';
import { skillGapAssessment } from './p2/skill-gap-assessment';
import { tnaReport } from './p2/tna-report';
import { prioritizing } from './p2/prioritizing';
import { businessOutcomes } from './p2/business-outcomes';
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
import { sdLearningStrategy } from './p4/sd-learning-strategy';
import { sdSolutionArchitecture } from './p4/sd-solution-architecture';
import { sdCurriculumDesign } from './p4/sd-curriculum-design';
import { sdCourseDesign } from './p4/sd-course-design';
import { sdInstructionalStrategy } from './p4/sd-instructional-strategy';
import { sdContentStrategy } from './p4/sd-content-strategy';
import { sdLearningJourney } from './p4/sd-learning-journey';
import { sdLxd } from './p4/sd-lxd';
import { sdMicrolearning } from './p4/sd-microlearning';
import { sdBlendedLearning } from './p4/sd-blended-learning';
import { sdSocialLearning } from './p4/sd-social-learning';
import { sdExperientialLearning } from './p4/sd-experiential-learning';
import { sdScenarioBased } from './p4/sd-scenario-based';
import { sdSimulationBased } from './p4/sd-simulation-based';
import { sdGamification } from './p4/sd-gamification';
import { sdAdaptiveLearning } from './p4/sd-adaptive-learning';
import { sdMobileLearning } from './p4/sd-mobile-learning';
import { sdVilt } from './p4/sd-vilt';
import { sdIlt } from './p4/sd-ilt';
import { sdSelfPaced } from './p4/sd-self-paced';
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
  businessNeeds,
  organizationalAnalysis,
  taskAnalysis,
  personAnalysis,
  performanceGap,
  rootCause,
  knowledgeVsSkill,
  environmentalBarriers,
  performanceConsulting,
  stakeholderInterviews,
  employeeSurveys,
  focusGroups,
  observation,
  documentAnalysis,
  competencyMapping,
  skillGapAssessment,
  tnaReport,
  prioritizing,
  businessOutcomes,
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
  sdLearningStrategy,
  sdSolutionArchitecture,
  sdCurriculumDesign,
  sdCourseDesign,
  sdInstructionalStrategy,
  sdContentStrategy,
  sdLearningJourney,
  sdLxd,
  sdMicrolearning,
  sdBlendedLearning,
  sdSocialLearning,
  sdExperientialLearning,
  sdScenarioBased,
  sdSimulationBased,
  sdGamification,
  sdAdaptiveLearning,
  sdMobileLearning,
  sdVilt,
  sdIlt,
  sdSelfPaced,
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

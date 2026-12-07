export type CourseAvailability = 'available' | 'in-development' | 'planned';

export type CourseFunctionId =
	| 'capture'
	| 'proposals'
	| 'growth-strategy'
	| 'markets-accounts'
	| 'solutions-transition'
	| 'growth-operations';

export interface CourseFunction {
	id: CourseFunctionId;
	title: string;
	description: string;
	order: number;
}

export interface CourseRecord {
	id: string;
	slug: string;
	functionId: CourseFunctionId;
	level?: 101 | 201;
	title: string;
	availability: CourseAvailability;
	summary: string;
	decision: string;
	workProduct: string;
	entry: string;
	lessons: string[];
	storyTitle: string;
	duration?: string;
	sceneCount?: number;
	publicPath?: string;
}

export const courseFunctions: CourseFunction[] = [
	{
		id: 'capture',
		title: 'Capture',
		description: 'Qualify the opportunity, build a supported position, and decide where to invest.',
		order: 1,
	},
	{
		id: 'proposals',
		title: 'Proposals',
		description: 'Turn the supported offer into an evaluable, controlled response.',
		order: 2,
	},
	{
		id: 'growth-strategy',
		title: 'Growth Strategy & Execution',
		description: 'Choose positions, allocate scarce capacity, and translate priorities into accepted work.',
		order: 3,
	},
	{
		id: 'markets-accounts',
		title: 'Markets & Accounts',
		description: 'Turn market signals and customer access into evidence-backed account campaigns.',
		order: 4,
	},
	{
		id: 'solutions-transition',
		title: 'Solutions & Transition',
		description: 'Shape a credible technical offer and the path by which a customer can adopt it.',
		order: 5,
	},
	{
		id: 'growth-operations',
		title: 'Growth Operations',
		description: 'Make portfolio evidence, capacity, decisions, and organizational learning inspectable.',
		order: 6,
	},
];

export const courses: CourseRecord[] = [
	{
		id: 'C101',
		slug: 'capture-101',
		functionId: 'capture',
		level: 101,
		title: 'Capture 101: Qualify & Position',
		availability: 'in-development',
		summary:
			'Build a factual basis for deciding whether an opportunity deserves pursuit resources and what must be learned next.',
		decision: 'Should we advance, defer, reshape, or stop?',
		workProduct: 'A qualification brief that separates evidence, inference, unknowns, and the next decision-changing action.',
		entry: 'No prerequisite.',
		lessons: [
			'Understand the buying problem',
			'Qualify the opportunity',
			'Map customer and competitor evidence',
			'Build a supported position',
			'Connect evidence to the next decision',
		],
		storyTitle: 'The Forecast Improved Before the Facts Did',
	},
	{
		id: 'C201',
		slug: 'capture-201',
		functionId: 'capture',
		level: 201,
		title: 'Capture 201: Lead the Pursuit',
		availability: 'planned',
		summary:
			'Lead a pursuit under incomplete evidence, credible competition, constrained capacity, and delivery risk.',
		decision: 'What must change for this pursuit to become worth the next investment?',
		workProduct: 'A defensible capture plan and investment recommendation challenged through Blue Team and Black Hat.',
		entry: 'Capture 101 or equivalent practical experience.',
		lessons: [
			'Build the capture plan',
			'Conduct Blue Team and Black Hat',
			'Develop teaming and price assumptions',
			'Make investment recommendations',
			'Transfer strategy into proposal planning',
		],
		storyTitle: 'The Competitor Had a Better Explanation',
	},
	{
		id: 'P101',
		slug: 'proposals-101',
		functionId: 'proposals',
		level: 101,
		title: 'Proposals 101: Competitive Edition',
		availability: 'available',
		summary:
			'Learn how qualification, win strategy, evaluator logic, writing, review, and recovery combine into a credible offer.',
		decision: 'What answer can the evaluator find, understand, credit, and select?',
		workProduct: 'Supported answer logic for a fictional maintenance-transition opportunity.',
		entry: 'No prerequisite.',
		lessons: [
			'Proposal fundamentals',
			'Qualification and capture orientation',
			'Plan and write for evaluation',
			'Review and recover the offer',
			'Applied capstone',
		],
		storyTitle: 'The Answer Was in the Draft, Somewhere',
		duration: '22:46',
		sceneCount: 33,
		publicPath: '/courses/proposals-101/',
	},
	{
		id: 'P201',
		slug: 'proposals-201',
		functionId: 'proposals',
		level: 201,
		title: 'Proposals 201: Write, Review & Recover',
		availability: 'planned',
		summary:
			'Produce an integrated section, review it from the evaluator perspective, repair defects, and verify the final offer.',
		decision: 'Is the answer coherent, supportable, and ready to survive evaluation and delivery?',
		workProduct: 'An evaluable proposal section, supporting visual, and independently verified review record.',
		entry: 'Proposals 101 or equivalent practical experience.',
		lessons: [
			'Analyze the request',
			'Plan and draft the section',
			'Build useful visuals',
			'Conduct Pink, Red, Green, Gold, and White Glove',
			'Verify recovery and release readiness',
		],
		storyTitle: 'Closed in the Tracker, Unresolved in the Offer',
	},
	{
		id: 'GSTR',
		slug: 'growth-strategy',
		functionId: 'growth-strategy',
		title: 'Growth Strategy',
		availability: 'planned',
		summary:
			'Choose markets and positions, allocate investment, and make portfolio choices that survive capacity constraints.',
		decision: 'Where will we invest, what will wait, and what condition would change the choice?',
		workProduct: 'A growth thesis and supported resource choices.',
		entry: 'No prerequisite; operating responsibility recommended.',
		lessons: [
			'Choose markets and positions',
			'Establish priorities',
			'Allocate investment',
			'Develop strategic partnerships',
			'Plan growth integration after acquisitions',
		],
		storyTitle: 'Every Priority Needed the Same People',
	},
	{
		id: 'GEXEC',
		slug: 'execute-growth-plan',
		functionId: 'growth-strategy',
		title: 'Execute the Growth Plan',
		availability: 'planned',
		summary:
			'Turn enterprise priorities into owned work, accepted handoffs, visible dependencies, and course corrections.',
		decision: 'What has the receiving team accepted, and what can it now do?',
		workProduct: 'An operating plan with owners, resources, accepted milestones, and decision triggers.',
		entry: 'Growth Strategy or equivalent planning responsibility.',
		lessons: [
			'Translate priorities into work',
			'Coordinate functions and capacity',
			'Execute partner and integration plans',
			'Review evidence and exceptions',
			'Scale, reshape, or stop',
		],
		storyTitle: 'The Deliverable Arrived Without a Handoff',
	},
	{
		id: 'ACCT',
		slug: 'discovery-account-campaigns',
		functionId: 'markets-accounts',
		title: 'Discovery & Account Campaigns',
		availability: 'planned',
		summary:
			'Use market signals and customer discovery to build an account campaign around consequential unknowns.',
		decision: 'What must the next engagement teach us or enable?',
		workProduct: 'An account campaign grounded in customer evidence.',
		entry: 'No prerequisite.',
		lessons: [
			'Interpret market signals',
			'Conduct mission discovery',
			'Map stakeholders and authorities',
			'Sequence engagements',
			'Hand off qualified pursuits',
		],
		storyTitle: 'The Meeting Went Well, but the Account Was Still a Guess',
	},
	{
		id: 'SOLN',
		slug: 'solution-shaping-adoption',
		functionId: 'solutions-transition',
		title: 'Solution Shaping & Adoption',
		availability: 'planned',
		summary:
			'Connect the technical approach to evidence, integration, acceptance, operations, and sustainment.',
		decision: 'What must be true for someone to accept, operate, and sustain this capability?',
		workProduct: 'A supported solution baseline and credible adoption path.',
		entry: 'No prerequisite; technical or transition experience recommended.',
		lessons: [
			'Frame the problem',
			'Design the solution',
			'Substantiate discriminators',
			'Plan adoption and sustainment',
			'Capture delivery evidence',
		],
		storyTitle: 'The Demonstration Finished Before the Adoption Plan Started',
	},
	{
		id: 'OPS',
		slug: 'run-growth-system',
		functionId: 'growth-operations',
		title: 'Run the Growth System',
		availability: 'planned',
		summary:
			'Operate the evidence, capacity, forecast, decision, and learning system behind the growth portfolio.',
		decision: 'What decision does the current status support, and what exception needs attention?',
		workProduct: 'A reliable portfolio review and operating cadence.',
		entry: 'No prerequisite; portfolio or operations responsibility recommended.',
		lessons: [
			'Maintain intelligence',
			'Establish pipeline evidence',
			'Build forecasts',
			'Coordinate capacity',
			'Run decision-focused reviews',
		],
		storyTitle: 'Everything Was Green Until Someone Asked for the Decision',
	},
];

export const availabilityLabels: Record<CourseAvailability, string> = {
	available: 'Available now',
	'in-development': 'In development',
	planned: 'Planned',
};

export const lessonPattern = [
	'Decision or problem',
	'Field note or teaching story',
	'Method and worked visual',
	'Practice and debrief',
];

export const coursePrinciples = [
	'Customer understanding develops through observation, questions, and evidence about the work.',
	'A capture strategy should survive a fair comparison and support commitments delivery can execute.',
	'A claim is only as strong as the relevance and limits of its evidence.',
	'A visual earns its space by exposing a sequence, relationship, decision, or comparison.',
	'A review finding needs an observable repair and an independent verification step.',
	'Delivery experience should change future discovery, capture, solution design, and investment choices.',
];

export const getCourse = (id: string) => {
	const course = courses.find((candidate) => candidate.id === id);
	if (!course) throw new Error(`Unknown course: ${id}`);
	return course;
};

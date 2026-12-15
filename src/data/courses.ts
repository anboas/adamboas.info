export type CourseAvailability = 'available' | 'in-development' | 'planned';

export type CourseFunctionId =
	| 'capture'
	| 'proposals'
	| 'growth-strategy'
	| 'markets-accounts'
	| 'solutions-transition'
	| 'growth-operations'
	| 'agentic-systems';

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
	durationSeconds?: number;
	sceneCount?: number;
	publicPath?: string;
	publishedAt?: string;
	chapters?: CourseChapter[];
	stories?: CourseStory[];
	principles?: string[];
	resources?: CourseResources;
}

export interface CourseChapter {
	index: number;
	title: string;
	detail: string;
	startSeconds: number;
	startTime: string;
}

export type CourseStoryStatus = 'expanded-public-composite' | 'constructed-teaching-scenario' | 'fictional-case';

export interface CourseStory {
	title: string;
	status: CourseStoryStatus;
	description: string;
}

export interface CourseResources {
	videoPath: string;
	captionsPath: string;
	posterPath: string;
	transcriptTextPath: string;
	transcriptMarkdownPath: string;
	transcriptJsonPath: string;
	sourceNotesPath: string;
	workProducts?: CourseWorkProduct[];
}

export interface CourseWorkProduct {
	title: string;
	description: string;
	format: string;
	path: string;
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
	{
		id: 'agentic-systems',
		title: 'Agentic Systems',
		description: 'Employ agents as bounded institutional capacity with explicit authority, evidence, and acceptance.',
		order: 7,
	},
];

export const courses: CourseRecord[] = [
	{
		id: 'C101',
		slug: 'capture-101',
		functionId: 'capture',
		level: 101,
		title: 'Capture 101: Qualify & Position',
		availability: 'available',
		summary:
			'Build a factual basis for deciding whether an opportunity deserves pursuit resources and what must be learned next.',
		decision: 'Should we advance, defer, reshape, or stop?',
		workProduct:
			'A qualification brief that separates evidence, inference, unknowns, and the next decision-changing action.',
		entry: 'No prerequisite.',
		lessons: [
			'Understand the buying problem',
			'Qualify the opportunity',
			'Map customer and competitor evidence',
			'Build a supported position',
			'Connect evidence to the next decision',
		],
		storyTitle: 'The Forecast Improved Before the Facts Did',
		duration: '14:40',
		durationSeconds: 879.667,
		sceneCount: 14,
		publicPath: '/courses/capture-101/',
		publishedAt: '2026-12-07',
		chapters: [
			{
				index: 1,
				title: 'Decide what deserves pursuit',
				detail: 'Define qualification as an investment decision.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Recognize the opportunity',
				detail: 'Separate activity, access, signals, and evidence.',
				startSeconds: 58,
				startTime: '00:58',
			},
			{
				index: 3,
				title: 'Build the evidence base',
				detail: 'Map the buying system, position, competition, and PWin.',
				startSeconds: 296,
				startTime: '04:56',
			},
			{
				index: 4,
				title: 'Make the qualification decision',
				detail: 'Turn unknowns into owned evidence work and a bounded recommendation.',
				startSeconds: 602.267,
				startTime: '10:02',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Qualify the fictional maintenance-transition opportunity.',
				startSeconds: 726.733,
				startTime: '12:06',
			},
		],
		stories: [
			{
				title: 'The Forecast Improved Before the Facts Did',
				status: 'expanded-public-composite',
				description: 'A team raises PWin as activity increases, then discovers the evidence did not change.',
			},
			{
				title: 'Maintenance-transition qualification case',
				status: 'fictional-case',
				description: 'A recompete with continuity risk, an incumbent, possible modernization, and material unknowns.',
			},
		],
		principles: [
			'Access is not customer understanding.',
			'A rising PWin without new evidence is confidence theater.',
			'Stop protects focus.',
		],
		resources: {
			videoPath: '/media/courses/capture-101/course.mp4',
			captionsPath: '/media/courses/capture-101/course.vtt',
			posterPath: '/media/courses/capture-101/poster.png',
			transcriptTextPath: '/files/courses/capture-101/transcript.txt',
			transcriptMarkdownPath: '/files/courses/capture-101/transcript.md',
			transcriptJsonPath: '/files/courses/capture-101/transcript.json',
			sourceNotesPath: '/files/courses/capture-101/source-notes.md',
		},
	},
	{
		id: 'C201',
		slug: 'capture-201',
		functionId: 'capture',
		level: 201,
		title: 'Capture 201: Lead the Pursuit',
		availability: 'available',
		summary:
			'Lead a pursuit under incomplete evidence while preserving the traceable path from the technical ideal to the actual offer.',
		decision: 'What must change for this pursuit to become worth the next investment?',
		workProduct: 'A defensible capture plan and investment recommendation with an owned solution-degradation record.',
		entry: 'Capture 101 or equivalent practical experience.',
		lessons: [
			'Build the capture plan',
			'Conduct Blue Team and Black Hat',
			'Develop teaming and price assumptions',
			'Integrate the theoretical, practical, and actual solution lineage',
			'Make investment recommendations',
			'Transfer strategy into proposal planning',
		],
		storyTitle: 'The Competitor Had a Better Explanation',
		duration: '19:12',
		durationSeconds: 1152.333,
		sceneCount: 21,
		publicPath: '/courses/capture-201/',
		publishedAt: '2026-12-07',
		chapters: [
			{
				index: 1,
				title: 'Lead a qualified pursuit',
				detail: 'Start with a pursuit contract and a decision system.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Challenge the position',
				detail: 'Prepare and run Blue Team against customer logic and evidence.',
				startSeconds: 130.333,
				startTime: '02:10',
			},
			{
				index: 3,
				title: 'Compete against a capable rival',
				detail: 'Run Black Hat and compare offers on the same priorities.',
				startSeconds: 395,
				startTime: '06:35',
			},
			{
				index: 4,
				title: 'Invest and transfer',
				detail: 'Integrate solution, team, price, proof, and the proposal handoff.',
				startSeconds: 749.133,
				startTime: '12:29',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Lead the maintenance pursuit through challenge and a conditional advance.',
				startSeconds: 958.733,
				startTime: '15:58',
			},
		],
		stories: [
			{
				title: 'The Competitor Had a Better Explanation',
				status: 'constructed-teaching-scenario',
				description:
					'A Black Hat team reveals that the incumbent has a more credible transition story than the challenger expected.',
			},
			{
				title: 'Maintenance-transition pursuit',
				status: 'fictional-case',
				description:
					'The qualified opportunity gains rival hypotheses, teaming choices, price constraints, and proposal-transfer conditions.',
			},
		],
		principles: [
			'Blue Team is a strategy challenge, not a status presentation.',
			'A weak rival story protects the home team from learning.',
			'A competitive move changes the comparison and has an owner.',
			'Capture preserves the ideal, owns every degradation, and transfers the actual baseline with restoration triggers.',
		],
		resources: {
			videoPath: '/media/courses/capture-201/course.mp4',
			captionsPath: '/media/courses/capture-201/course.vtt',
			posterPath: '/media/courses/capture-201/poster.png',
			transcriptTextPath: '/files/courses/capture-201/transcript.txt',
			transcriptMarkdownPath: '/files/courses/capture-201/transcript.md',
			transcriptJsonPath: '/files/courses/capture-201/transcript.json',
			sourceNotesPath: '/files/courses/capture-201/source-notes.md',
		},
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
		publishedAt: '2026-12-07',
		durationSeconds: 1366,
		chapters: [
			{
				index: 1,
				title: 'Foundation',
				detail: 'What makes an offer credible and easy to evaluate.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Qualify and capture',
				detail: 'PWin, customer decisions, win strategy, and price-to-win.',
				startSeconds: 164,
				startTime: '02:44',
			},
			{
				index: 3,
				title: 'Plan and write for scoring',
				detail: 'Crosswalks, section plans, proof, visuals, and evaluable prose.',
				startSeconds: 545,
				startTime: '09:05',
			},
			{
				index: 4,
				title: 'Review, recover, and learn',
				detail: 'Color teams, predicted scoring, verified recovery, and feedback.',
				startSeconds: 850,
				startTime: '14:10',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Build the winning logic for a transition section.',
				startSeconds: 1174,
				startTime: '19:34',
			},
		],
		stories: [
			{
				title: 'The Answer Was in the Draft, Somewhere',
				status: 'expanded-public-composite',
				description:
					'A sound technical answer remains difficult to credit until requirement, method, and proof are reorganized for the evaluator.',
			},
			{
				title: 'Maintenance-transition proposal',
				status: 'fictional-case',
				description:
					'A fictional response connects qualification, win strategy, evaluator logic, writing, and review recovery.',
			},
		],
		principles: [
			'Capture should make the strongest true claim.',
			'A visual earns its space by exposing sequence, relationship, decision, or comparison.',
			'Delivery evidence should improve the next pursuit.',
		],
		resources: {
			videoPath: '/media/courses/proposals-101/proposals-101-competitive.mp4',
			captionsPath: '/media/courses/proposals-101/proposals-101-competitive.vtt',
			posterPath: '/media/courses/proposals-101/proposals-101-poster.png',
			transcriptTextPath: '/files/courses/proposals-101/transcript.txt',
			transcriptMarkdownPath: '/files/courses/proposals-101/transcript.md',
			transcriptJsonPath: '/files/courses/proposals-101/transcript.json',
			sourceNotesPath: '/files/courses/proposals-101/Proposals-101-Competitive-Source-Notes.md',
		},
	},
	{
		id: 'P201',
		slug: 'proposals-201',
		functionId: 'proposals',
		level: 201,
		title: 'Proposals 201: Write, Review & Recover',
		availability: 'available',
		summary:
			'Produce an integrated section, preserve the accepted solution lineage, repair defects, and verify the final offer.',
		decision: 'Is the answer coherent, supportable, and ready to survive evaluation and delivery?',
		workProduct:
			'An evaluable proposal section reconciled to the accepted solution lineage and independently verified review record.',
		entry: 'Proposals 101 or equivalent practical experience.',
		lessons: [
			'Analyze the request',
			'Plan and draft the section',
			'Build useful visuals',
			'Conduct Pink, Red, Green, Gold, and White Glove',
			'Reconcile the actual offer to its theoretical and practical lineage',
			'Verify recovery and release readiness',
		],
		storyTitle: 'Closed in the Tracker, Unresolved in the Offer',
		duration: '20:18',
		durationSeconds: 1217.867,
		sceneCount: 22,
		publicPath: '/courses/proposals-201/',
		publishedAt: '2026-12-07',
		chapters: [
			{
				index: 1,
				title: 'Turn strategy into an evaluable offer',
				detail: 'Start from a qualified pursuit, planned offer, and observable proposal contract.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Plan and build the answer',
				detail: 'Crosswalk the decision, plan the section, and build an evaluator-scannable page.',
				startSeconds: 128.867,
				startTime: '02:08',
			},
			{
				index: 3,
				title: 'Apply the five writing passes',
				detail: 'Separate argument, compliance, evidence, one voice, and production reality.',
				startSeconds: 397.3,
				startTime: '06:37',
			},
			{
				index: 4,
				title: 'Review, recover, and release',
				detail: 'Run Pink, Red, Green, Gold, White Glove, and verified recovery.',
				startSeconds: 657.9,
				startTime: '10:57',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Repair the transition answer and every affected commitment.',
				startSeconds: 1023.9,
				startTime: '17:03',
			},
		],
		stories: [
			{
				title: 'Closed in the Tracker, Unresolved in the Offer',
				status: 'expanded-public-composite',
				description:
					'A finding is marked closed while the method, visual, staffing, schedule, and estimate remain inconsistent.',
			},
			{
				title: 'The Answer Was in the Draft, Somewhere',
				status: 'expanded-public-composite',
				description: 'The technical idea survives, but the section is rebuilt around the evaluator decision.',
			},
		],
		principles: [
			'A good review changes the artifact.',
			'One voice is a separate editorial pass, not a substitute for argument or compliance.',
			'Closure requires an observable repair and independent verification.',
			'Green Team prevents drafting, pricing, or production edits from becoming hidden solution degradations.',
		],
		resources: {
			videoPath: '/media/courses/proposals-201/course.mp4',
			captionsPath: '/media/courses/proposals-201/course.vtt',
			posterPath: '/media/courses/proposals-201/poster.png',
			transcriptTextPath: '/files/courses/proposals-201/transcript.txt',
			transcriptMarkdownPath: '/files/courses/proposals-201/transcript.md',
			transcriptJsonPath: '/files/courses/proposals-201/transcript.json',
			sourceNotesPath: '/files/courses/proposals-201/source-notes.md',
		},
	},
	{
		id: 'GSTR',
		slug: 'growth-strategy',
		functionId: 'growth-strategy',
		title: 'Growth Strategy: Choose Where to Place the Bet',
		availability: 'available',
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
		duration: '17:57',
		durationSeconds: 1077.1,
		sceneCount: 19,
		publicPath: '/courses/growth-strategy/',
		publishedAt: '2026-12-07',
		chapters: [
			{
				index: 1,
				title: 'Turn ambition into resource choices',
				detail: 'Define strategy as a choice under scarce capacity.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Build a defensible growth thesis',
				detail: 'Separate market attractiveness from organizational position.',
				startSeconds: 126.7,
				startTime: '02:06',
			},
			{
				index: 3,
				title: 'Choose and sequence the portfolio',
				detail: 'Compare initiatives, expose constraints, and use evidence gates.',
				startSeconds: 343.6,
				startTime: '05:43',
			},
			{
				index: 4,
				title: 'Govern the choices',
				detail: 'Set investment conditions, accepted handoffs, and decision-focused reviews.',
				startSeconds: 671.533,
				startTime: '11:11',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Choose the next ninety days for a capacity-constrained portfolio.',
				startSeconds: 875.233,
				startTime: '14:35',
			},
		],
		stories: [
			{
				title: 'Every Priority Needed the Same People',
				status: 'constructed-teaching-scenario',
				description:
					'Individually attractive initiatives collide when viewed against shared architects, relationships, and investment capacity.',
			},
			{
				title: 'Ninety-day portfolio decision',
				status: 'fictional-case',
				description:
					'Three initiatives compete for the same scarce resources under different evidence and readiness conditions.',
			},
		],
		principles: [
			'Strategy turns ambition into explicit resource choices.',
			'Every investment needs a condition, decision trigger, and boundary.',
			'Delivery evidence should change the next portfolio choice.',
		],
		resources: {
			videoPath: '/media/courses/growth-strategy/course.mp4',
			captionsPath: '/media/courses/growth-strategy/course.vtt',
			posterPath: '/media/courses/growth-strategy/poster.png',
			transcriptTextPath: '/files/courses/growth-strategy/transcript.txt',
			transcriptMarkdownPath: '/files/courses/growth-strategy/transcript.md',
			transcriptJsonPath: '/files/courses/growth-strategy/transcript.json',
			sourceNotesPath: '/files/courses/growth-strategy/source-notes.md',
		},
	},
	{
		id: 'GEXEC',
		slug: 'execute-growth-plan',
		functionId: 'growth-strategy',
		title: 'Execute the Growth Plan',
		availability: 'available',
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
		duration: '17:55',
		durationSeconds: 1074.433,
		sceneCount: 19,
		publicPath: '/courses/execute-growth-plan/',
		publishedAt: '2026-12-08',
		chapters: [
			{
				index: 1,
				title: 'Turn strategy into accepted work',
				detail: 'Define execution as accepted, capacity-backed work.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Turn priorities into operating work',
				detail: 'Build outcome chains, work packages, and receiver-defined completion.',
				startSeconds: 120.467,
				startTime: '02:00',
			},
			{
				index: 3,
				title: 'Coordinate work across boundaries',
				detail: 'Secure handoffs, capacity, partnerships, and integration workstreams.',
				startSeconds: 389.267,
				startTime: '06:29',
			},
			{
				index: 4,
				title: 'Review, correct, and learn',
				detail: 'Expose exceptions, decision rights, and correction triggers.',
				startSeconds: 663.533,
				startTime: '11:03',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Repair the next thirty days of a stalled growth initiative.',
				startSeconds: 868.333,
				startTime: '14:28',
			},
		],
		stories: [
			{
				title: 'The Deliverable Arrived Without a Handoff',
				status: 'constructed-teaching-scenario',
				description:
					'A strategy package is complete, but no receiving team has accepted the work it was meant to enable.',
			},
			{
				title: 'Thirty-day execution recovery',
				status: 'fictional-case',
				description:
					'A constrained portfolio must restore ownership, capacity, receiver acceptance, and decision triggers.',
			},
		],
		principles: [
			'Produced is not accepted; accepted is not yet applied.',
			'Capacity is committed only when the responsible owner accepts it.',
			'A review earns its place by changing work, resources, or a decision.',
		],
		resources: {
			videoPath: '/media/courses/execute-growth-plan/course.mp4',
			captionsPath: '/media/courses/execute-growth-plan/course.vtt',
			posterPath: '/media/courses/execute-growth-plan/poster.png',
			transcriptTextPath: '/files/courses/execute-growth-plan/transcript.txt',
			transcriptMarkdownPath: '/files/courses/execute-growth-plan/transcript.md',
			transcriptJsonPath: '/files/courses/execute-growth-plan/transcript.json',
			sourceNotesPath: '/files/courses/execute-growth-plan/source-notes.md',
		},
	},
	{
		id: 'ACCT',
		slug: 'discovery-account-campaigns',
		functionId: 'markets-accounts',
		title: 'Discovery & Account Campaigns: Turn Access Into Evidence',
		availability: 'available',
		summary: 'Use market signals and customer discovery to build an account campaign around consequential unknowns.',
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
		duration: '18:51',
		durationSeconds: 1130.933,
		sceneCount: 19,
		publicPath: '/courses/discovery-account-campaigns/',
		publishedAt: '2026-12-08',
		chapters: [
			{
				index: 1,
				title: 'Turn access into evidence',
				detail: 'Separate interest and access from a supported account position.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Understand the customer work',
				detail: 'Observe workflows, preserve evidence boundaries, and design discovery.',
				startSeconds: 125.367,
				startTime: '02:05',
			},
			{
				index: 3,
				title: 'Map the account and sequence learning',
				detail: 'Connect stakeholders, authority, buying, adoption, and engagement order.',
				startSeconds: 411.867,
				startTime: '06:51',
			},
			{
				index: 4,
				title: 'Decide and transfer',
				detail: 'Run the account review and earn the handoff into Capture 101.',
				startSeconds: 802.2,
				startTime: '13:22',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Design the next three evidence-producing moves.',
				startSeconds: 915.233,
				startTime: '15:15',
			},
		],
		stories: [
			{
				title: 'The Meeting Went Well, but the Account Was Still a Guess',
				status: 'constructed-teaching-scenario',
				description:
					'A friendly meeting creates momentum while the operational problem, authority, and adoption path remain unclear.',
			},
			{
				title: 'Maintenance-transition account campaign',
				status: 'fictional-case',
				description:
					'An account team sequences discovery around continuity, access, workflow, buying, and receiver uncertainty.',
			},
		],
		principles: [
			'Access creates an opportunity to learn, not proof of demand.',
			'Observe the customer work before naming the solution.',
			'Every engagement should resolve a consequential uncertainty or enable a decision.',
		],
		resources: {
			videoPath: '/media/courses/discovery-account-campaigns/course.mp4',
			captionsPath: '/media/courses/discovery-account-campaigns/course.vtt',
			posterPath: '/media/courses/discovery-account-campaigns/poster.png',
			transcriptTextPath: '/files/courses/discovery-account-campaigns/transcript.txt',
			transcriptMarkdownPath: '/files/courses/discovery-account-campaigns/transcript.md',
			transcriptJsonPath: '/files/courses/discovery-account-campaigns/transcript.json',
			sourceNotesPath: '/files/courses/discovery-account-campaigns/source-notes.md',
		},
	},
	{
		id: 'SOLN',
		slug: 'solution-shaping-adoption',
		functionId: 'solutions-transition',
		title: 'Solution Shaping & Adoption: Build the Path to Mission Use',
		availability: 'available',
		summary:
			'Trace the technically ideal solution through evidenced institutional constraints and delivery realities into an owned actual commitment.',
		decision: 'Why should we not deliver the theoretical ideal, and what evidence supports every degradation from it?',
		workProduct:
			'A theoretical, practical, and actual solution lineage with an owned degradation record and credible adoption path.',
		entry: 'No prerequisite; technical or transition experience recommended.',
		lessons: [
			'Define the theoretical ideal',
			'Derive the practical solution from evidenced institutional constraints',
			'Derive the actual solution from evidenced delivery realities',
			'Own every degradation and preserve restoration triggers',
			'Carry the lineage through adoption and sustainment',
		],
		storyTitle: 'The Team Started With What It Thought It Could Deliver',
		duration: '19:11',
		durationSeconds: 1150.833,
		sceneCount: 19,
		publicPath: '/courses/solution-shaping-adoption/',
		publishedAt: '2026-12-08',
		chapters: [
			{
				index: 1,
				title: 'Trace the solution from ideal to actual',
				detail: 'Define one controlled lineage instead of three disconnected options.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Build and constrain the ideal',
				detail: 'Require evidence for every practical and actual degradation.',
				startSeconds: 132.733,
				startTime: '02:12',
			},
			{
				index: 3,
				title: 'Compare, own, and adopt the lineage',
				detail: 'Expose consequences, owners, authorities, recovery paths, and adoption conditions.',
				startSeconds: 415.167,
				startTime: '06:55',
			},
			{
				index: 4,
				title: 'Review and decide',
				detail: 'Control changes, review the lineage, and make the adoption recommendation explicit.',
				startSeconds: 768.233,
				startTime: '12:48',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Build the lineage, choose the actual path, and preserve restoration triggers.',
				startSeconds: 938.133,
				startTime: '15:38',
			},
		],
		stories: [
			{
				title: 'The Team Started With What It Thought It Could Deliver',
				status: 'constructed-teaching-scenario',
				description:
					'A team starts with a constrained design and loses the evidence trail back to the technically ideal answer.',
			},
			{
				title: 'Maintenance-visibility adoption decision',
				status: 'fictional-case',
				description: 'A promising prototype must earn a bounded next investment through receiver-centered evidence.',
			},
		],
		principles: [
			'Define the theoretical ideal before feasibility filters narrow the answer.',
			'Every practical and actual degradation requires evidence, consequence, ownership, acceptance, and a restoration trigger.',
			'The actual solution is the responsible commitment, but it must remember the ideal.',
		],
		resources: {
			videoPath: '/media/courses/solution-shaping-adoption/course.mp4',
			captionsPath: '/media/courses/solution-shaping-adoption/course.vtt',
			posterPath: '/media/courses/solution-shaping-adoption/poster.png',
			transcriptTextPath: '/files/courses/solution-shaping-adoption/transcript.txt',
			transcriptMarkdownPath: '/files/courses/solution-shaping-adoption/transcript.md',
			transcriptJsonPath: '/files/courses/solution-shaping-adoption/transcript.json',
			sourceNotesPath: '/files/courses/solution-shaping-adoption/source-notes.md',
		},
	},
	{
		id: 'OPS',
		slug: 'run-growth-system',
		functionId: 'growth-operations',
		title: 'Run the Growth System',
		availability: 'available',
		summary: 'Operate the evidence, capacity, forecast, decision, and learning system behind the growth portfolio.',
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
		duration: '17:20',
		durationSeconds: 1039.967,
		sceneCount: 19,
		publicPath: '/courses/run-growth-system/',
		publishedAt: '2026-12-08',
		chapters: [
			{
				index: 1,
				title: 'Make the portfolio inspectable',
				detail: 'Turn operating status into a decision surface.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Make status evidence-backed',
				detail: 'Connect pipeline state and forecast claims to evidence and age.',
				startSeconds: 125.133,
				startTime: '02:05',
			},
			{
				index: 3,
				title: 'Operate capacity and exceptions',
				detail: 'Expose resource conflicts and route exceptions to the right decision.',
				startSeconds: 387.667,
				startTime: '06:27',
			},
			{
				index: 4,
				title: 'Preserve lineage and learning',
				detail: 'Keep decisions traceable and make lessons change the next workflow.',
				startSeconds: 625.6,
				startTime: '10:25',
			},
			{
				index: 5,
				title: 'Applied capstone',
				detail: 'Rebuild a misleading portfolio review around evidence and decisions.',
				startSeconds: 830.3,
				startTime: '13:50',
			},
		],
		stories: [
			{
				title: 'Everything Was Green Until Someone Asked for the Decision',
				status: 'constructed-teaching-scenario',
				description:
					'A healthy-looking dashboard fails to answer the unresolved investment, capacity, and evidence questions underneath it.',
			},
			{
				title: 'Portfolio operating review',
				status: 'fictional-case',
				description:
					'A mixed portfolio is rebuilt around evidence age, decision ownership, capacity conflicts, and explicit exceptions.',
			},
		],
		principles: [
			'Status should expose the evidence, decision, and exception behind the label.',
			'A forecast is an argument about timing and conditions, not a date in a field.',
			'A lesson becomes operational only when it changes the next workflow and is checked in use.',
		],
		resources: {
			videoPath: '/media/courses/run-growth-system/course.mp4',
			captionsPath: '/media/courses/run-growth-system/course.vtt',
			posterPath: '/media/courses/run-growth-system/poster.png',
			transcriptTextPath: '/files/courses/run-growth-system/transcript.txt',
			transcriptMarkdownPath: '/files/courses/run-growth-system/transcript.md',
			transcriptJsonPath: '/files/courses/run-growth-system/transcript.json',
			sourceNotesPath: '/files/courses/run-growth-system/source-notes.md',
		},
	},
	{
		id: 'SBIR',
		slug: 'sbir-phase-iii',
		functionId: 'solutions-transition',
		title: 'SBIR Phase III: Qualify, Shape, and Close',
		availability: 'available',
		summary:
			'Move existing and emerging customer work toward a defensible SBIR or STTR Phase III award by proving lineage, creating government pull, choosing the route, and equipping the contracting team.',
		decision: 'Should we pursue, partner, acquire or novate, reshape, or stop?',
		workProduct:
			'A Phase III qualification decision and minimum contracting decision package with lineage, parties, funds, buyer, scope, risk, and owners.',
		entry:
			'No prerequisite; designed for business development, capture, solution, account, partner, and growth leaders.',
		lessons: [
			'Mine live customer work before the requirement reaches the street',
			'Test authority, eligibility, technical lineage, rights, and control',
			'Assemble the mission owner, funder, buyer, counsel, holder, and executor',
			'Choose the direct, assisted, prime, subcontract, transaction, or competitive route',
			'Give contracting a nine-artifact decision package',
			'Sell the mission path, handle objections, and run a 30-day proof sprint',
		],
		storyTitle: 'The Requirement Was Headed to the Street',
		duration: '24:18',
		durationSeconds: 1457.733,
		sceneCount: 23,
		publicPath: '/courses/sbir-phase-iii/',
		publishedAt: '2026-12-14',
		chapters: [
			{
				index: 1,
				title: 'Why Phase III matters',
				detail: 'Use Phase III for the right strategic reasons and read the visible adoption curve honestly.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Authority, eligibility, and lineage',
				detail: 'Separate statutory authority from entitlement and prove the technical and organizational chain.',
				startSeconds: 250.667,
				startTime: '04:10',
			},
			{
				index: 3,
				title: 'Build the government buying coalition',
				detail:
					'Connect the mission owner, funds, buyer, counsel, holder, rights, route, pricing, and delivery record.',
				startSeconds: 621.967,
				startTime: '10:21',
			},
			{
				index: 4,
				title: 'Convert pipeline into an awardable path',
				detail:
					'Mine customer work, qualify the opportunity, choose the operating route, and create government pull.',
				startSeconds: 990.4,
				startTime: '16:30',
			},
			{
				index: 5,
				title: 'Applied conversion capstone',
				detail:
					'Make a defensible decision and run a 30-day proof sprint before the open-market path hardens.',
				startSeconds: 1235.4,
				startTime: '20:35',
			},
		],
		stories: [
			{
				title: 'The Requirement Was Headed to the Street',
				status: 'constructed-teaching-scenario',
				description:
					'A funded mission requirement, a related Phase II award, and an attractive defensive option that is not yet an awardable strategy.',
			},
			{
				title: 'Six-month Phase III qualification case',
				status: 'fictional-case',
				description:
					'A team must prove lineage, control, funding, buying route, delivery readiness, and ownership before the requirement reaches the open market.',
			},
		],
		principles: [
			'Sole-source eligible does not mean automatic award.',
			'Technical lineage and the buying path must both be real.',
			'Sell the mission path and decision record, not a contracting shortcut.',
		],
		resources: {
			videoPath: '/media/courses/sbir-phase-iii/course.mp4',
			captionsPath: '/media/courses/sbir-phase-iii/course.vtt',
			posterPath: '/media/courses/sbir-phase-iii/poster.png',
			transcriptTextPath: '/files/courses/sbir-phase-iii/transcript.txt',
			transcriptMarkdownPath: '/files/courses/sbir-phase-iii/transcript.md',
			transcriptJsonPath: '/files/courses/sbir-phase-iii/transcript.json',
			sourceNotesPath: '/files/courses/sbir-phase-iii/source-notes.md',
			workProducts: [
				{
					title: 'Phase III conversion playbook',
					description:
						'Five-page field guide covering qualification, lineage, routes, government selling, contracting artifacts, objections, and the proof sprint.',
					format: 'PDF',
					path: '/files/courses/sbir-phase-iii/conversion-playbook.pdf',
				},
				{
					title: 'Candidate register',
					description: 'Editable opportunity register with scoring, hard stops, route, evidence actions, owners, and decision.',
					format: 'CSV',
					path: '/files/courses/sbir-phase-iii/candidate-register.csv',
				},
				{
					title: 'Lineage crosswalk',
					description: 'Editable element-by-element template for mapping proposed scope to the prior SBIR/STTR record.',
					format: 'CSV',
					path: '/files/courses/sbir-phase-iii/lineage-crosswalk.csv',
				},
			],
		},
	},
	{
		id: 'A101',
		slug: 'governed-agentic-systems-101',
		functionId: 'agentic-systems',
		level: 101,
		title: 'Governed Agentic Systems 101: Authority, Evidence & Acceptance',
		availability: 'available',
		summary:
			'Learn how to employ agents as bounded institutional capacity by defining work, preserving authority, retaining evidence, and requiring acceptance.',
		decision: 'Is this work suitable for an agent, and what operating model makes the assignment acceptable?',
		workProduct:
			'A governed Work Unit with explicit authority, evidence, acceptance, escalation, suspension, revocation, and retirement conditions.',
		entry: 'No prerequisite; familiarity with operational work or enterprise governance is helpful.',
		lessons: [
			'Put employment before automation',
			'Screen work and reserve human acts',
			'Define the Work Unit and acceptance states',
			'Trace authority and bound consequential action',
			'Connect employment, ACP, CAF, and acceptance',
			'Design degraded operation, revocation, and retirement',
			'Measure net capacity before scaling',
		],
		storyTitle: 'The Agent Finished Work No One Had Authorized',
		duration: '31:04',
		durationSeconds: 1864.365,
		sceneCount: 27,
		publicPath: '/courses/governed-agentic-systems-101/',
		publishedAt: '2026-12-08',
		chapters: [
			{
				index: 1,
				title: 'Employment before automation',
				detail: 'Start with institutional purpose, accountable ownership, and acceptance rather than model access.',
				startSeconds: 0,
				startTime: '00:00',
			},
			{
				index: 2,
				title: 'Define governed work',
				detail: 'Screen suitability, reserve human acts, and specify a bounded Work Unit.',
				startSeconds: 281.9,
				startTime: '04:41',
			},
			{
				index: 3,
				title: 'Preserve authority and bound action',
				detail: 'Make authority traversable and separate information from permission to act.',
				startSeconds: 669.4,
				startTime: '11:09',
			},
			{
				index: 4,
				title: 'Prove, supervise, and recover',
				detail: 'Connect ACP, CAF, acceptance, runtime states, exceptions, and revocation.',
				startSeconds: 1000.633,
				startTime: '16:40',
			},
			{
				index: 5,
				title: 'Earn capacity',
				detail: 'Count operating burden, prove the employment model, and govern a complete Work Unit.',
				startSeconds: 1380.5,
				startTime: '23:00',
			},
		],
		stories: [
			{
				title: 'The Agent Finished Work No One Had Authorized',
				status: 'constructed-teaching-scenario',
				description:
					'A technically completed assignment fails because the institution never established the authority, evidence, receiver, or acceptance path.',
			},
			{
				title: 'Policy-impact agent Work Unit',
				status: 'fictional-case',
				description:
					'A bounded agent traces authoritative sources and drafts an impact brief while people retain interpretation, issuance, waiver, risk acceptance, and official action.',
			},
		],
		principles: [
			'A capable model is not institutional capacity.',
			'Prompts are data, not authority.',
			'Completion, evidence sufficiency, acceptance, and closure are different states.',
		],
		resources: {
			videoPath: '/media/courses/governed-agentic-systems-101/course.mp4',
			captionsPath: '/media/courses/governed-agentic-systems-101/course.vtt',
			posterPath: '/media/courses/governed-agentic-systems-101/poster.png',
			transcriptTextPath: '/files/courses/governed-agentic-systems-101/transcript.txt',
			transcriptMarkdownPath: '/files/courses/governed-agentic-systems-101/transcript.md',
			transcriptJsonPath: '/files/courses/governed-agentic-systems-101/transcript.json',
			sourceNotesPath: '/files/courses/governed-agentic-systems-101/source-notes.md',
		},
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

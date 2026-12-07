export type CourseStatus = 'Available now' | 'Next build' | 'Planned';

export type CoursePlan = {
	sequence: string;
	status: CourseStatus;
	stage: string;
	title: string;
	summary: string;
	artifact: string;
	href?: string;
};

export const coursePlans: CoursePlan[] = [
	{
		sequence: '01',
		status: 'Available now',
		stage: 'Propose and prove',
		title: 'Proposals 101: Competitive Edition',
		summary:
			'Qualify the pursuit, make the comparison defensible, write for evaluator credit, and recover risk in the artifact.',
		artifact: 'A scored proposal-section plan and six reusable field tools.',
		href: '/courses/proposals-101/',
	},
	{
		sequence: '02',
		status: 'Next build',
		stage: 'Shape and qualify',
		title: 'Capture 201: Build the Position Before the RFP',
		summary:
			'Turn weak signals, customer access, competitive intelligence, and price pressure into an evidence-backed investment decision.',
		artifact: 'A customer evidence map, competitive move, gate brief, and PWin change log.',
	},
	{
		sequence: '03',
		status: 'Planned',
		stage: 'Write for decision',
		title: 'Evaluator Writing Lab',
		summary:
			'Turn technically correct content into an answer whose compliance, value, risk, and proof are easy to find and easy to score.',
		artifact: 'A solicitation crosswalk, section plan, selling visual, and scored rewrite.',
	},
	{
		sequence: '04',
		status: 'Planned',
		stage: 'Review and recover',
		title: 'Reviews That Repair the Artifact',
		summary:
			'Run color teams as decision and recovery systems instead of meetings that produce comments without changing the offer.',
		artifact: 'A review scorecard, finding-to-fix log, recovery owner map, and verification pass.',
	},
	{
		sequence: '05',
		status: 'Planned',
		stage: 'Learn and compound',
		title: 'The Defense Growth Learning System',
		summary:
			'Connect sensing, capture, transition, delivery, debrief, and portfolio choices so one pursuit improves the next.',
		artifact: 'An evidence register, feedback loop, and scale-or-stop decision map.',
	},
];

export const learningLoop = [
	{
		step: 'Sense',
		detail: 'Read policy, budget, mission, and delivery friction before demand hardens into a solicitation.',
	},
	{
		step: 'Shape',
		detail: 'Turn access into understanding, then understanding into a position the customer can believe.',
	},
	{
		step: 'Prove',
		detail: 'Connect the solution, discriminator, price, and delivery evidence into the strongest true claim.',
	},
	{
		step: 'Decide',
		detail: 'Make the evaluator, gate owner, or accepting authority able to act without reconstructing the argument.',
	},
	{
		step: 'Learn',
		detail: 'Move debrief and delivery evidence upstream so the next pursuit starts with a stronger position.',
	},
];

export const courseStandard = [
	'Frame a consequential decision, not just a body of knowledge.',
	'Produce an artifact the learner can use on real work.',
	'Make the evidence, authority, and acceptance path visible.',
	'Carry the learning forward instead of ending at completion.',
];

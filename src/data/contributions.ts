/**
 * Structured, public-safe version of docs/bayer-contributions-report.md
 * and docs/bayer-contributions-report-2026-12.md.
 * Internal platform, project, team and event names are intentionally generic.
 */

export interface Mission {
  id: string;
  name: string;
  period: string;
  start: string;
  /** ISO year-month, or null while ongoing. */
  end: string | null;
  roles: string[];
  delivered: string;
}

export const operatingModel = {
  name: 'Dynamic Shared Ownership',
  text: 'Bayer runs on Dynamic Shared Ownership: people join the missions where they add the most value instead of staying in one fixed team. My title stayed Data Analyst, but I held several roles across four missions.',
};

export const missions: Mission[] = [
  {
    id: 'core-asset',
    name: 'Consumer core data asset',
    period: 'Mar 2026 – present',
    start: '2026-03',
    end: null,
    roles: ['Data analyst', 'Scrum master', 'Project coordinator'],
    delivered: 'Rebuilt the asset wiki and data catalog, built the team’s Azure DevOps board and ran its scrum ceremonies, and owned the asset’s metadata artifacts.',
  },
  {
    id: 'talk-to-data',
    name: 'Talk-to-Data pilot',
    period: 'Apr – Jun 2026',
    start: '2026-04',
    end: '2026-06',
    roles: ['Data analyst', 'AI solution tester'],
    delivered: 'Turned marketing business questions into SQL, compared AI assistants, and built and validated Databricks Genie spaces with subject-matter experts.',
  },
  {
    id: 'adoption',
    name: 'UCL adoption squad',
    period: 'Jul 2026 – present',
    start: '2026-07',
    end: null,
    roles: ['Contributor', 'Technical writer', 'Front-end contributor'],
    delivered: 'Promoted enterprise-wide adoption of UCL (Unified Consumption Layer): wrote the UCL federated registry capability card and quick-start guide, rebuilt the capability roadmap as a filterable release timeline, and walked teams outside Consumer Health through the semantic layer.',
  },
  {
    id: 'semantic-layer',
    name: 'Semantic-layer enablement squad',
    period: 'Sep 2026 – present',
    start: '2026-09',
    end: null,
    roles: ['Repo admin', 'Enablement lead', 'Reviewer'],
    delivered: 'Set up repository governance, CI and the docs site, onboarded six teams, delivered the first pillar data products, shipped the shared agent skills and a feedback loop from AI answers to metadata fixes, and wrote design proposals.',
  },
];

export const bayerStats = [
  { value: '53', label: 'pull requests merged', detail: '69 authored' },
  { value: '68', label: 'issues authored', detail: 'user stories + acceptance criteria' },
  { value: '32', label: 'code reviews', detail: 'on 21 pull requests' },
  { value: '148', label: 'commits', detail: 'across 5 repositories' },
  { value: '6', label: 'teams onboarded', detail: 'to the semantic layer' },
  { value: '3', label: 'agent skills shipped', detail: 'onboarding, creation guide, feedback review' },
];

export const goldenTest = {
  product: 'pillar-data-product',
  passed: 4,
  total: 4,
  averageScore: 4.57,
  maxScore: 5,
  verdict: 'Go',
  findings: [
    'The agent stated a business rule that is not documented in the glossary or precedence rules. Asked the steward to document it, or for the agent to stop stating it.',
    'Rounding in prose, and technical column names shown to business users.',
    'The golden set was too small and too easy. Proposed multi-wave, edge-case and out-of-scope tests.',
  ],
};

export const metadataArtifacts = [
  { name: 'Governance contract', purpose: 'Ownership, purpose and terms of use' },
  { name: 'Terminology registry', purpose: 'Business glossary for the product' },
  { name: 'Table data dictionary', purpose: 'Column-level definitions' },
  { name: 'Semantic precedence rules', purpose: 'Which definition wins when sources disagree' },
  { name: 'Technical access', purpose: 'How consumers get access' },
  { name: 'Golden queries', purpose: 'Reference questions and expected SQL' },
];

export const aiWorkflow = {
  rule: 'AI drafts, I decide.',
  steps: [
    { who: 'human', step: 'frame()', text: 'I define the problem, the constraints and what “done” means.' },
    { who: 'ai', step: 'draft()', text: 'Cursor, GitHub Copilot, Claude or Databricks Genie drafts code, docs, analyses or options.' },
    { who: 'human', step: 'review()', text: 'I review, test and validate: strict builds, unit tests, type checks, visual checks.' },
    { who: 'human', step: 'decide()', text: 'I make the call, own it, and disclose when an analysis came from a model.' },
  ],
  examples: [
    'Posted a model-generated option analysis labelled as such, then argued my own position separately. It changed the recommendation.',
    'Tested an AI data product with AI: sent each golden question to the agent platform via MCP and compared answers and SQL with the golden set.',
    'Built a docs-site workflow diagram, CI workflows and infrastructure-as-code changes with Cursor agents, each PR carrying its own validation evidence.',
    'Wrote a documentation rule for AI agents, then checked it on four fresh agent sessions before asking for approval.',
    'Built a feedback-review skill with an agent: it reads tester feedback on AI answers, groups it by field, and proposes metadata fixes that an expert approves in a PR.',
  ],
};

export type DecisionStatus = 'accepted' | 'proposed';

export interface Decision {
  id: string;
  title: string;
  status: DecisionStatus;
  context: string;
  decision: string;
  why?: string;
  role: string;
}

export const decisions: Decision[] = [
  {
    id: 'ADR-001',
    title: 'Native GitHub controls instead of custom CI for access control',
    status: 'accepted',
    context: 'Analysts and stewards needed to edit semantics freely without being able to change the engine.',
    decision: 'CODEOWNERS as an allowlist, a push ruleset and an admin team, instead of my own custom path-guard CI. I closed my own PR three days after opening it.',
    why: 'Platform-native controls over custom code someone has to maintain. It also removed a second admin list and a check that read its rules from the PR it was checking.',
    role: 'Designed, implemented and documented it, and wrote the admin rollout runbook.',
  },
  {
    id: 'ADR-002',
    title: 'Pillar data products, not one monolith',
    status: 'accepted',
    context: 'One large marketing analytics data product could not be reviewed as a whole. Pillars had different owners and licensing, and reviewer time was scarce.',
    decision: 'Independent pillar data products, composed later into one product, with table semantics reusable across products. Drafts merged with deployment flags off.',
    role: 'Co-designed the structure, wrote the decision record, and enforced it as reviewer.',
  },
  {
    id: 'ADR-003',
    title: 'Minimum viable metadata',
    status: 'accepted',
    context: 'Teams were stalling on schemas with hundreds of fields.',
    decision: 'Publish with about 10 core fields, check the product in the registry, then iterate.',
    why: 'Lowers the entry barrier and gets real feedback early.',
    role: 'My own principle, applied in every onboarding.',
  },
  {
    id: 'ADR-004',
    title: 'Schema evolution: never add mandatory fields',
    status: 'proposed',
    context: 'Artifact schemas, registry schemas and mappings change over time, and version fields were inconsistent.',
    decision: 'New fields always arrive as optional (minor). Renames and removals are major versions, migrated by script in one bot PR. One unified schema-version block replaces three inconsistent fields.',
    why: 'If the rule holds, “regenerate and redeploy everything” always works and the engine stays simple.',
    role: 'Disclosed the AI option analysis, then wrote and defended my own position.',
  },
  {
    id: 'ADR-005',
    title: 'Unstructured reports as their own data product',
    status: 'accepted',
    context: 'Third-party market research reports needed to be usable by agents.',
    decision: 'Report files become a separate data product. Vectorized content is agent context, not a data product, and semantics live as metadata on document chunks.',
    role: 'Agreed with the proposal and documented the architecture and ingestion flow.',
  },
  {
    id: 'ADR-006',
    title: 'Mermaid → draw.io on the wiki',
    status: 'accepted',
    context: 'The wiki’s rendering backend could not draw Mermaid diagrams.',
    decision: 'Convert every diagram to draw.io.',
    role: 'Converted, validated the XML, and confirmed no Mermaid blocks remained.',
  },
  {
    id: 'ADR-007',
    title: 'A capability roadmap as a release timeline, without percentages',
    status: 'accepted',
    context: 'An adoption dashboard was ranking business units against each other, and visitors could not see what had been released, what was in progress and what came next.',
    decision: 'Drop the percentages and redesign the roadmap as a quarter × architecture release timeline: counts of released, in-progress and planned capabilities that filter the view, architecture layer filters, a details drawer linking to capability documentation, and a list view on phones.',
    why: 'A roadmap should inform, not rank. Placing each release on the architecture shows where it fits.',
    role: 'Dropping the percentages was the squad’s direction, and I implemented it. I then designed and built the release timeline over two iterations, with tests. Squads confirmed the milestone texts.',
  },
  {
    id: 'ADR-008',
    title: 'Live docs previews replace downloadable artifacts',
    status: 'accepted',
    context: 'Reviewers had to download and unzip a build to see a docs change.',
    decision: 'Every docs PR gets a rendered preview link, removed on merge. Strict builds still run, with read-only workflow permissions.',
    why: 'Reviewers should click a link, not unzip a build.',
    role: 'Built the preview workflow and removed the old one.',
  },
  {
    id: 'ADR-009',
    title: 'A simple shared skills folder before a full skills hub',
    status: 'accepted',
    context: 'Colleagues wanted to share agent skills, but the full hub in RFC-001 would take time to build and be hard to contribute to.',
    decision: 'Skills live in one shared folder in the repository. A blocking CI check validates each skill’s frontmatter, and code owners review every change.',
    why: 'Lowers the barrier to contribute. The full hub can come later if usage justifies it.',
    role: 'Proposed it, set up the folder, check and review rules, and shipped the first three skills.',
  },
  {
    id: 'ADR-010',
    title: 'Only fixes leave the machine in the feedback loop',
    status: 'accepted',
    context: 'Tester feedback on AI answers contains names, free text and sometimes sensitive questions.',
    decision: 'Feedback reports stay local and testers are pseudonymized. Only the proposed metadata fixes go into a PR, where an expert approves them field by field.',
    why: 'Testers give honest feedback only if it cannot be traced back to them.',
    role: 'Designed and built the review tool and skill, and ran the first review cycle.',
  },
  {
    id: 'ADR-011',
    title: 'Built-in feedback instead of spreadsheet test logs',
    status: 'accepted',
    context: 'Testers logged AI agent results in a spreadsheet form.',
    decision: 'Use the agent platform’s built-in feedback controls and read the feedback with a script.',
    why: 'Less effort for testers, and the feedback becomes machine-readable for the review cycle.',
    role: 'My decision. I built the reader that turns the feedback into a review report.',
  },
  {
    id: 'ADR-012',
    title: 'AI agents follow the documentation rules too',
    status: 'accepted',
    context: 'The team took an older, tool-specific path out of the official workflow, but the docs and the AI agents that write them still pointed to it.',
    decision: 'Remove it in four layers: switch the feature off by default, add a rule that agents read, add a CI warning, and clean up the old pages.',
    why: 'Agents now write much of the documentation, so the rules have to apply to them as well.',
    role: 'Implemented all four layers and tested the rule on fresh agent sessions.',
  },
  {
    id: 'ADR-013',
    title: 'A data product and its storage in one pull request',
    status: 'accepted',
    context: 'Storage for a new data product was created in a separate repository through three promotion PRs, which confused new users.',
    decision: 'Move storage creation into the data product repository, so one PR creates both.',
    why: 'One PR, one review, one deployment.',
    role: 'Spotted the friction while onboarding a team, proposed the change and scoped the integration. The data architect migrated the deployment bundle.',
  },
  {
    id: 'ADR-014',
    title: 'Test before approving',
    status: 'accepted',
    context: 'Agent skills and rules can read well and still fail when an agent runs them.',
    decision: 'Run a skill or rule end to end before approving it.',
    why: 'An end-to-end run of a colleague’s skill surfaced four fixes before it reached users.',
    role: 'Applied it as reviewer.',
  },
];

export interface Proposal {
  id: string;
  title: string;
  status: string;
  summary: string;
  points: string[];
}

export const proposals: Proposal[] = [
  {
    id: 'RFC-001',
    title: 'Agent Skills hub for the semantic layer',
    status: 'shipped, simplified',
    summary: 'A governed catalog of agent skills that helps stewards write metadata artifacts, published to an internal AI marketplace for Cursor, Claude Code and Copilot.',
    points: [
      'Each skill: a spec-compliant SKILL.md, a skill.yaml validated by JSON Schema, and a changelog.',
      'Blocking CI from day one: spec, policy, template sync, generated catalog, secret and size scans.',
      'Every authoring skill ends by running the engine’s own validators.',
      'Grounded in a survey of 8 public skill repositories.',
      'Shipped in December as a simpler shared folder (ADR-009), with three skills.',
    ],
  },
  {
    id: 'RFC-002',
    title: 'Semantic Quality Framework',
    status: 'proposed',
    summary: 'Turns a quality-configuration artifact into a semantic quality checker for every metadata PR.',
    points: [
      'Five dimensions: completeness, informativeness, controlled vocabulary, clarity, consistency.',
      'Deterministic rules, statistical similarity and LLM checks. LLM checks never block.',
      'Blocking by severity, and only on objects changed in the PR, so it can be switched on without fixing all existing issues first.',
      'Rolled out in phases, from warnings only to blocking.',
    ],
  },
];

export const openIdeas = [
  'Ontology-grade quality checks (ROBOT, OWL reasoners): validate → explain → repair.',
  'Reusable glossaries across data products, like table dictionaries already are.',
  'A plain-language mode of the onboarding skill for business users.',
  'A no-code way for business teams to create data products.',
];

export const bayerTimeline = [
  { when: '2026-03', text: 'Joined Bayer Consumer Health as Data Analyst' },
  { when: '2026-04', text: 'Talk-to-Data pilot: business questions → SQL, multi-model comparison, first Genie space with validated metadata' },
  { when: '2026-06', text: 'Core data asset wiki restructure begins' },
  { when: '2026-08', text: '13-section data catalog, design docs, Mermaid → draw.io, 79-page cleanup' },
  { when: '2026-09', text: 'First metadata artifacts in the semantic layer engine; issue forms, PR template, feature → main' },
  { when: '2026-10', text: 'Joined the enablement squad; repo governance; interactive workflow diagram; pillar data product decision; IaC volumes in 3 environments; first talk' },
  { when: '2026-11', text: 'First 2 pillar data products deployed; golden queries 4/4; live docs previews; Week of Stars talk; RFC-001 and RFC-002' },
  { when: '2026-12', text: '5 data products deployed, 1 in expert review; shared agent skills folder and 3 skills; feedback loop from AI answers to metadata fixes; agent documentation rules; capability roadmap merged; walkthroughs for teams outside Consumer Health' },
];

export const talks = [
  {
    title: 'Driving enterprise adoption of UCL (Unified Consumption Layer)',
    event: 'Internal technology conference',
    date: 'October 2026',
    note: 'Made the case for enterprise-wide adoption of UCL as the shared layer for consuming governed data.',
  },
  {
    title: 'UCL adoption and the semantic layer engine',
    event: 'Week of Stars',
    date: 'November 2026',
    note: 'Showed how version-controlled documentation becomes AI-ready data products, published to UCL and queried by Talk-to-Data agents.',
  },
  {
    title: 'Reusing the semantic layer across divisions',
    event: 'Walkthroughs for teams outside Consumer Health',
    date: 'November – December 2026',
    note: 'Three sessions for teams outside Consumer Health, walking them through the docs-as-code workflow so they could reuse it.',
  },
];

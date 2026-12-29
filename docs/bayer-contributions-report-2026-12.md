# Bayer Consumer Health — Work & Contributions Report (update)

**Period:** 25 November 2026 – 29 December 2026 · **Title:** Data Analyst · **Location:** Warsaw
**Previous report:** [`bayer-contributions-report.md`](bayer-contributions-report.md) (March – 25 November 2026)

> Public, sanitized version, cleaned up the same way as the previous report. Colleague names, internal URLs, repository links, business figures and data values from testing are removed. Project and platform names (UCL, PRIME, Agentic Insights Hub, Genie) are kept. Every statement below is traceable to a GitHub issue, pull request, review or comment I authored in this period.

---

## 1. Summary

In this period the semantic layer moved from *people write metadata by hand* to *agents guide people through it*, and I built most of that guidance layer:

- **Agent skills as product.** Using AI coding assistants in the repository is now part of the official process:
  - I shipped a shared agent skills folder with its own validation and review rules.
  - I wrote three skills:
    - an onboarding skill that interviews new users and routes them;
    - a data product creation guide skill;
    - a feedback review cycle that turns user feedback from the AI agent into reviewed metadata fixes.
- **Closing the loop between AI answers and metadata.** Business testers rate the agent's answers in the Agentic Insights Hub. The feedback review cycle reads those ratings, finds the root cause in the metadata artifacts, proposes field-level fixes and opens a pull request for an SME to review. The first run produced five approved fixes and a retest list.
- **Documentation rules for agents, not only for people.** I turned a team decision (Genie is no longer part of the official path) into a config change, an `AGENTS.md` rule, a non-blocking CI check and a full cleanup of the docs. I tested that the rule works by giving four fresh AI agents docs tasks without telling them about it; all four found and applied it.
- **Lowering the entry barrier.** Business users and finance analysts were struggling to get started. In response I made the docs' access steps a single checklist, added a plain-language mode for business users, and pushed to move Databricks volume creation into the same pull request as the data product.
- **Reuse across Bayer.** I presented the semantic layer to colleagues from Pharma and to a team in China who want to reuse it, and contributed to the team's 2027 roadmap.

---

## 2. In numbers (this period)

| Metric | Value |
|---|---|
| Issues and pull requests authored | 39 (19 PRs, 20 issues) |
| Pull requests merged | 16 (15 new, plus the UCL roadmap PR from the previous period) |
| Colleagues' pull requests reviewed | 10 |
| Commits to company repositories | 40, across 3 repositories |
| Agent skills shipped | 3 (onboarding, data product creation guide, feedback review cycle) |
| Unit tests added with the feedback review cycle | 50 |
| Fixes approved in the first feedback review cycle | 5 (plus 1 deferred, with questions for the SME) |
| PRIME pillar data product improvements reviewed and merged | 5 (four pillars plus the unstructured-data product) |
| Presentations to teams outside Consumer Health | 3 (two to Pharma colleagues, one to a team in China) |

---

## 3. Themes and evidence

### 3.1 Agent skills: AI-assisted work as a governed product

**Shared skills folder (from my Skills hub proposal).**
- I scaled my original proposal (a marketplace plugin with sidecar metadata and a large CI suite) down to a shared `.agents/skills/` folder that anyone who opens the repo in Cursor gets with no install step. **Why:** a steward should be able to write a skill with nothing but a `SKILL.md`.
- I wrote a blocking check: the skill name must match its folder, a description must be present, only spec-allowed fields are used, and artifact codes must be valid. A CI workflow runs it.
- With a follow-up PR, every skill now needs a semantic-layer admin's approval (CODEOWNERS), and the check is a required status check. **Why:** skills tell agents what to do in the repo, so they are treated like framework code.
- I proved the enforcement with a throwaway PR: a failing check blocked the merge, and a valid skill was still held for Code Owner review.

**Onboarding skill.**
- Starts automatically when someone new opens the repo (wired through `AGENTS.md`). It asks for role, goal and experience with clickable options, then routes the user to what they need: creating a data product, the feedback cycle, or Git basics.
- Shows real example artifacts instead of only empty templates. A "New here?" section in the README gives a copy-paste starter prompt.
- I wrote the test plan to check routing, for example that the skill does not trigger when someone asks for the feedback cycle.

**Data product creation guide skill.**
- Walks stewards through the documented creation flow in interview mode: maturity level, drafting from real examples, registering the product, validating, and a draft PR. It asks for confirmation before every change and edits only the steward-owned paths.
- I applied all seven points from the engine lead's review, including a gitignored drafts folder, volume checks for all three environments, and a shorter interview.

**Testing a colleague's skill end to end.**
- Before approving a colleague's new *data product definition interview* skill, I ran it for real: a 21-question business interview, three drafted artifacts, and a draft PR.
- I wrote up what worked: the question rhythm, pause and resume, and no invented values.
- I fixed four things the test exposed. The most important: draft PRs are silently skipped by CI, so the skill's own validator must be run and its output reported. The others were measures that were never followed up, picker mode for open-ended questions, and an incomplete statement of what the schema requires.

**Next round, from testing with a colleague.**
- I planned a plain-language mode for business users:
  - no technical terms;
  - "saved / sent for review / published" instead of commit, PR and merge;
  - a silent working branch;
  - "short product code" instead of "suffix".
- Also planned: a fallback for AI models that cannot show clickable questions, and a YAML-only path.

**Agent rules for naming.**
- I added an always-on rule, aligned across the skills and docs, so agents propose full Unity Catalog table file names (`catalog_schema_table`), matching what the validator expects.

### 3.2 Closing the AI feedback loop: from tester ratings to metadata fixes

**The idea.** Business users test data products in the Agentic Insights Hub with thumbs up, thumbs down and comments. I turned that into a repeatable cycle where an AI agent and a data steward improve the metadata together, as the first step towards metadata that improves itself from feedback.

**The feedback review cycle (skill plus a Python CLI, about 3,100 lines with 50 tests).**
1. The steward asks Cursor to "run the feedback review cycle" for a data product.
2. The agent checks the steward's Databricks access step by step and explains how to fix anything missing. It reads the conversations with the steward's own sign-in, through parameterised SQL. It is read-only and stores no tokens.
3. It shows new feedback by tester, newest first, with ratings. The steward can leave out developers, test accounts, single turns or time ranges.
4. It analyses every item against the artifacts (root cause, category, decision) and also catches implicit signals such as follow-up corrections and retries, because explicit ratings are rare.
5. It presents a field-by-field table of proposed changes, applies the ones the steward approves on a new branch, asks for an SME reviewer suggested from the product's own ownership metadata, and opens the PR.
6. It ends with a retest list: the questions to ask the agent again once the fix is published.

**Privacy by design (my decision).** Only artifact changes leave the steward's machine. Analysis reports and the cycle register stay in a gitignored local folder, and testers appear only as stable 8-character pseudonyms. **Why:** tester names and chat content must not end up in a shared repository.

**First real run (PRIME BHT).** The first run found five metadata defects, all approved as fixes, plus one deferred item with questions for the SME:
- an undocumented rule the agent had to infer;
- an out-of-scope topic that was not declared;
- a label format the documentation did not match;
- a table description that misstated what the view holds;
- an output-layout preference stated by a tester.

Each fix is tied to the conversation turns behind it.

**Simpler testing for business users (my decision).** I replaced the Excel testing form with the Hub's built-in feedback controls. **Why:** less effort for testers, and the feedback becomes machine-readable for the review cycle.

### 3.3 Docs-as-Code and documentation governance

**Genie removed from the official path.** The team decided that Genie and the Knowledge Assistant stay as functionality but are no longer part of the official workflow, which now ends at the Agentic Insights Hub. I delivered it in four steps:
1. **Config:** `genie_enabled` now defaults to `false`, so new data products don't have to opt out. Behaviour of the existing products was kept, verified with the full test suite and a config comparison.
2. **Rule for agents and people:** an `AGENTS.md` documentation rule plus a Cursor rule that points to it, so the text lives in one place.
3. **Check:** a CI check that warns on new mentions, with 9 unit tests. The agent test is described in the summary above: four fresh agents, given docs tasks without being told about the rule, all applied it. One run showed the rule's wording was too strict, so I reworded it and retested.
4. **Cleanup:** 31 pages and diagrams, so that Genie and the Knowledge Assistant appear only on a dedicated optional page. Strict docs build and 194 tests pass.

**Other documentation work.**
- **Governance section:** a Governance section on the docs site, with the data product definition as its own page.
- **Access as one checklist:** create a GitHub account, request the platform role, check access. Before this, the role request was repeated five times in the guide.
- **Short links:** registered two internal short links to the docs site.
- **Archived diagram work:** closed the architecture-diagram issue with a record of what was delivered. The work that wasn't carried over is preserved as a git tag plus an offline bundle, with commands to restore it.

**UCL portal.** I merged my redesigned Capability Roadmap: a quarter × architecture release timeline with filters, a details drawer and a phone layout. Before merging I removed internal squad and DevOps links, because the roadmap is public within the company.

### 3.4 Platform and engineering design

- **Volume creation in the same pull request.** While onboarding the Finance team, I found that creating Databricks volumes in a separate repository, through three promotion PRs, confused new users.
  - I proposed moving it into the semantic layer repo, and the data architect agreed and migrated the bundle.
  - I then scoped the integration in a detailed issue:
    - run order between the bundle deploy and the release;
    - a declarative volume check instead of a live one;
    - plan validation on PRs;
    - blocking deletions after a destructive deploy happened;
    - environment gates and ownership;
    - updates to code, docs, diagrams and skills.
  - Meanwhile I added the new Finance product's volume in all three environments the old way.
- **UCL registry migration.** I drafted the full question list for the data architect and repo admins before the release pipeline moved to per-environment registries. It covered endpoints, authentication, re-upload behaviour, migration order, secrets, environment protection and test access.
- **Registry admin tool.** I checked feasibility against the live registry APIs and wrote the implementation plan:
  - list, search and download can be built now;
  - delete is not available on our registries' build, so it becomes a reversible "deregister" once they are upgraded;
  - runs are gated by admin approval through a GitHub environment;
  - a pinned API spec with a contract test.

  I also found that releases probably create duplicate registry records, because uploads always create a new record. I proposed a duplicates report and a separate fix.

### 3.5 Metadata and AI-ready data products

- **PRIME.**
  - Reviewed and approved the improvement PRs for four PRIME pillar data products and the unstructured-data product, and tracked the remaining pillar openly.
  - Reviewed the new IPG data product.
- **Business testing.** Ran the kickoff for early business testing of the BHT and MMM data products:
  - access to the Hub and to the data;
  - how to test, and what a good question looks like;
  - why the agent must say "not in the data" instead of guessing;
  - how to use the Hub from Cursor through MCP.

  The testers and I agreed to pause testing until mid-February 2027, so they could first finish a committed dashboard project.
- **Finance's first data product.** Took the Finance team through the new creation guide skill in a live session, using the minimum viable metadata approach: name, description, owner and the table dictionary first, everything else later.
- **Schema change governance.** Reviewed the schema and mapping change classification. In the versioning discussion I proposed splitting the large task into smaller pieces ordered by risk and impact.
- **Agentic Insights Hub contract check.** When reviewing the validator change, I pointed out that the engine-to-Hub integration itself was not yet documented.

### 3.6 Adoption across Bayer and planning

- **Pharma (two sessions).** I presented the semantic layer to a Pharma data governance lead and a Pharma lead data engineer who are looking for reusable components. I covered:
  - the artifact model and why YAML;
  - the two mandatory artifacts for a minimum viable product;
  - shared table documentation;
  - the CI/CD chain to Databricks and the registry;
  - the testing loop.

  I also pointed them to a related tool from another division.
- **A team in China.** Presented the publishing process, the artifact split by role, validation, the Hub, and the UCL roadmap. Gave the team read access so they can reuse parts of the repo.
- **Researching reuse of another division's tool.** Opened research on another division's business-friendly metadata tool, to see which parts the engine could reuse.
- **2027 roadmap.** Started the team's roadmap thread and contributed three inputs:
  - cover data products outside the accelerator, which needs people to evaluate other platforms and support new teams;
  - let non-IT users create data products through a business-friendly interface;
  - code review is the bottleneck, so define review rules and grow the reviewer pool.

  The draft 2027 roadmap includes outcomes for guided data product creation, onboarding teams outside the accelerator, and a governed skills library.

---

## 4. Key decisions (this period)

### 4.1 Keep the skills hub simple
- **Context:** My full Skills hub proposal included marketplace publishing, a sidecar metadata schema and a large CI suite.
- **Decision:** A shared in-repo `.agents/skills/` folder with a light, blocking frontmatter check, mandatory admin review for every skill, and the check as a required status.
- **Why:** Lower the barrier: a steward should be able to contribute a skill with just a `SKILL.md`. Governance comes from review, not from paperwork.

### 4.2 Only artifact changes leave the machine
- **Context:** The feedback review cycle reads real conversations between testers and the agent.
- **Decision:** Reports and the register stay local and gitignored. Testers are pseudonymized, and the PR contains only the edited artifacts plus an analysis without names.
- **Why:** Tester privacy. Names and chat content must not be stored in a shared repository.

### 4.3 Native feedback instead of an Excel form
- **Decision:** Testers rate answers in the Hub itself (thumbs up or down, a category, a comment).
- **Why:** Less effort for testers, and machine-readable feedback that the review cycle can process.
- **My role:** My decision, announced to leadership and the testers.

### 4.4 Agents must follow the documentation rules too
- **Context:** The team decided to take Genie out of the official path.
- **Decision:** Enforce it in four layers: a config default, an `AGENTS.md` rule, a warning-only CI check, and a docs cleanup. Test the rule on fresh agents before relying on it.
- **Why:** Most documentation is now written with AI agents. A rule that only people know about doesn't hold.

### 4.5 Data product and volume in one pull request
- **Context:** New users didn't understand why a separate repository and three PRs were needed before their data product could be released.
- **Decision:** Move volume creation into the semantic layer repo and integrate it into the creation flow.
- **My role:** Spotted the friction during onboarding, proposed the move, got the data architect's agreement and scoped the integration. The architect did the migration.

### 4.6 Test before approving
- **Decision:** I ran a colleague's new skill end to end before approving it, and turned what I found into a follow-up PR.
- **Why:** A skill review is only meaningful if someone has actually used the skill.

---

## 5. Timeline (this period)

| When | Milestone |
|---|---|
| 26 Nov | Kickoff of early business testing for PRIME BHT and MMM; questions prepared for the registry migration; architecture-diagram work archived |
| 27–30 Nov | Pharma presentations; Genie removed from the official path (config default, agent rule, CI check) |
| 1 Dec | Docs cleanup across 31 pages; Governance section on the docs site |
| 3 Dec | Internal short links; registry admin tool plan |
| 4 Dec | Shared agent skills folder; feedback review cycle; switch to native Hub feedback |
| 7–10 Dec | Skill review enforcement; first real feedback cycle on BHT; interview mode and local-only outputs; presentation to the team in China; 2027 roadmap inputs |
| 8–11 Dec | PRIME pillar and unstructured-data improvements reviewed and merged |
| 14 Dec | UCL Capability Roadmap timeline merged |
| 15 Dec | Onboarding and data product creation guide skills; Finance data product session; full table file name rule for agents; PRIME testing paused to February 2027 |
| 16 Dec | Volume creation agreed to move into the semantic layer repo |
| 21–22 Dec | Bundle integration scoped; skill plain-language plan; end-to-end test and fixes of the interview skill |
| 29 Dec | Access checklist with GitHub account creation merged |

---

## 6. Tools and methods used (new or used more in this period)

- **AI:** Cursor agent skills and rules (`AGENTS.md`, `.cursor/rules`), interview-style agent flows with clickable questions, Agentic Insights Hub MCP, an LLM judge used by the team's golden validation (promoted, not built by me), Microsoft Copilot for ideation (labelled as such).
- **Data and metadata:** Databricks Statement Execution API, Databricks CLI, Unity Catalog volumes, Databricks Asset Bundles, UCL Federated Registry API (OpenAPI analysis), pseudonymization.
- **Engineering:** Python CLIs with unit tests, GitHub Actions, CODEOWNERS and required status checks, GitHub environments as approval gates, MkDocs strict builds, Next.js/TypeScript (UCL portal).
- **Delivery:** issue-driven planning, decision records, end-to-end acceptance testing before approval, roadmap planning.

# CLAUDE.md: rules for every agent in this repository

These rules originate with Dolores Puckett, Owner of Aeonic Arts. The governance summary below is copied word for word from [`Aeonic-Arts-Inc/Aeonic-Operations/company/RULES_SUMMARY.md`](https://github.com/Aeonic-Arts-Inc/Aeonic-Operations/blob/main/company/RULES_SUMMARY.md). The full [Master Rules](https://github.com/Aeonic-Arts-Inc/Aeonic-Operations/blob/main/company/RULES.md) on `main` govern; a draft or a lagging copy cannot change policy. Change the summary only through synchronized Owner-reviewed pull requests.

## Aeonic Arts governance summary

The full Master Rules are `Aeonic-Arts-Inc/Aeonic-Operations/company/RULES.md` on `main`. They govern. This summary is copied word for word from `company/RULES_SUMMARY.md` in that repository. If you can read the full rules, read them; if you cannot, these limits still bind you.

**Mission.** Aeonic Arts revives canonical astrology (Dorotheus, the medieval Arabic astrologers, Bonatti, Lilly) and traditional tarot as a revenue-driven practice grounded in integrity, accountability and objective evidence. Protect the Owner's voice, time and money, in that order.

**Only Dolores (the Owner) may:**
- merge into `main` (except the Chief of Staff's QED and `Status: DRAFT` marketing merges in Rule 1);
- deploy, or change a live app, website, secret or billing setting;
- publish, post or send anything outside the company, or move a draft to `APPROVED` or `POSTED`;
- touch live secrets, or start a new project or initiative in a repository she has not classified;
- spend beyond the Rule 3 caps or add a subscription or service. Caps: $4 metered spend and 500,000 tokens per session; $9 and 1,000,000 tokens per New York day; 3 agents and 30 tool steps per autonomous run; 3 failed attempts at the same operation. No paid or multi-agent work until ledger readiness is verified, except where she approves it.

**You may, without asking** (inside the task you were given): create branches, commit, run tests, open draft pull requests, choose the method, work around a blocked path, register your own session and evidence in the ledger, add QED supplements, fix names and links in draft pull requests (never governance policy text), and sync these summaries. Specialists never mark a pull request ready or merge, except that any agent may merge its own append-only `company/ERROR-LOG.md` rows.

**How to work.** Before changing files, state the objective, scope, branch, acceptance criteria and risks in a few lines. A task is an outcome plus boundaries. You choose how. When something fails, read the raw error, find the cause, and try another route inside the boundaries before asking. Specialists never ask Dolores for approval: bring approvals, blockers and questions to the Chief of Staff, who decides everything not Owner-reserved and takes only her gates to her, as one question with options and a recommendation.

**Evidence.** Every claimed write cites its URL, ID or commit SHA. Tests cite the command and exit code. Report costs as measured, `not measured` or `in subscription (not measured)`; never invent a figure. Otherwise say `NOT WRITTEN`, `not run` or `not verified`. Status words: DONE, READY FOR REVIEW, PARTIALLY COMPLETE, ATTEMPTED, BLOCKED, NOT VERIFIED. Code and governance pull requests get one independent review before they are called ready; no recursive review loops.

**STOP / STOP ALL.** Halt controllable work within 30 seconds, report what stopped and what could not, and never roll back destructively.

**Records.** Record your native session ID in the ledger (`operations/session-ledger`), or in your pull request if you cannot. Never put client personal data, transcripts or secrets in a repository. Log your own rule breaks in `company/ERROR-LOG.md` and merge them yourself (append-only). Daily QEDs live at `Aeonic-Operations/sessions/YYYY-MM-DD.md`.

**Priorities.** Sales first, maintenance second, improvements third. Active repositories, all under `Aeonic-Arts-Inc`: Aeonic-Operations, Sales-and-Marketing, AeonicArts.com, Ephemeris-Engine, Synesis, Intuitive-Tarot-App, Social-Media-Aeonic-Arts.

## Companion governance documents

- `company/COMMUNICATION_CHANNELS.md`: allowed internal channels, delegated non-code merges and Owner-reserved gates.
- `company/ESCALATION_RUBRIC.md`: escalation criteria and decisions.
- `company/EVIDENCE_LOGGING_TEMPLATE.md`: proportional planning, verification and evidence.
- `company/LEDGER_AND_ENFORCEMENT.md` and `company/ledger/README.md`: native session registration, shared spending and stopping controls.
- `company/ORGANIZATION.md`: business responsibilities and approved operating decisions.
- `company/ERROR-LOG.md`: historical error register and improvement loop.
- `sessions/TEMPLATE.md`: consolidated daily QED.
- `company/TRANSITION_CHECKLIST_V0.8.md`: adoption record and operational readiness.
- `company/TRANSITION_CHECKLIST_V0.6.md`: historical adoption record, not current operating instructions.
- `company/handoff2026-10-30.md`: historical handoff record, not current operating instructions.

## This repository

Intuitive Shuffle: a phone-friendly 78-card tarot shuffle in plain HTML/JS, published with GitHub Pages.

- `docs/HANDOFF.md` is the project guide: where things stand, how it works, and the decisions already made. Read it before starting work. It is subordinate to the master rules above.
- Seed drift only, never outcome drift: the reader's input changes which reading comes up, never the odds. Every card stays 1 in 78 in every position (`docs/HANDOFF.md`, "Decisions already made"). Do not reopen those decisions without Dolores.
- Tests: `node --test` from the repository root.
- This repository is public, and GitHub Pages publishes `main`. Merging into `main` changes the live page, so it is publishing under Rule 1 and Rule 3.
- Company documents and session records (QEDs) live in the private repository `aeonic-operations`. Add it to the session and read `company/ORGANIZATION.md` and `company/ERROR-LOG.md` before writing a QED or an error-log row.

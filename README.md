# FAVR AI

*Human capacity by design.*

**Live site:** [www.favrai.org](https://www.favrai.org)

FAVR is a human-centered framework for developing, preserving and demonstrating the knowledge, skills and judgment people need when they work and learn with artificial intelligence. This repository holds the source of the public FAVR AI website.

> Just because we can produce something with artificial intelligence does not mean we possess the knowledge or competency necessary to evaluate it.
> — Arianna Zamora, Founder

## The framework

| | Principle | Governing question |
|---|---|---|
| **F** | Foundation: *Know it.* | What do I need to know, understand, or be able to do to accomplish this objective? |
| **A** | Augmentation: *Enhance it.* | Where can AI help me, and what parts of the thinking should remain my own? |
| **V** | Verification: *Check it.* | Can I determine whether this information, reasoning, or output is accurate and appropriate? |
| **R** | Responsibility: *Own it.* | Can I explain, defend, and take responsibility for this work? |

The objective determines the conditions of AI use. FAVR is not a fixed sequence; Verification can send a person back to Foundation, and Responsibility informs future decisions about Augmentation. **VOICE** (Viewpoint, Observations, Interpretation, Construction, Expression) is a companion framework for accountable authorship in AI-assisted writing.

## What's on the site

- **Seven interactive explanatory models:**
  - the FAVR framework with feedback loops;
  - the same framework applied to students, teachers, employees and researchers;
  - VOICE authorship layers;
  - accessibility settings in English, Spanish and Brazilian Portuguese;
  - access versus replacement;
  - assisted versus independent performance (hypothetical data);
  - error propagation through a workflow.
- **Three original self-paced instructional experiences** (`demos/`):
  - *The Price of Peace* (objective-aligned instructional design);
  - *FAVR — Own Your Thinking* (cognitive agency and intentional AI use);
  - *VOICE — Who Owns the Words and Ideas?* (human authorship).

  Each includes a learning-tools menu (language, read-aloud, vocabulary, sentence starters, text size, contrast, reduced distraction) and saves work only in the visitor's browser.
- **Future of Work:** human competency assurance as a *proposed* application. It covers independent competency, AI-augmented performance and evaluative competency as separate dimensions.
- **Research:** eight research areas and a curated list of related literature.

## Status, stated plainly

- **Developed:** the FAVR and VOICE frameworks, instructional applications, the demonstrations and the explanatory models.
- **Proposed:** technical operationalization, cognitive-safeguard technology, workforce applications, research studies and measurement approaches.
- **Not yet empirically validated:** effectiveness, reliability, generalizability, and impact on retention, transfer, reliance and verification.

The cited literature is related research. It does not evaluate or validate FAVR.

## How it's built

- A plain static site: HTML, CSS and vanilla JavaScript. No framework, no build step, no tracking, no third-party scripts. Fonts are self-hosted (SIL Open Font License).
- Each demonstration is a self-contained HTML file. It is embedded in a sandboxed preview and can also be opened full screen.
- The contact form uses Netlify Forms, with validation and a honeypot. It shows a confirmation only after a successful submission.
- Accessibility (WCAG 2.2 AA used as a design target, not a certification claim) includes:
  - semantic landmarks;
  - keyboard-operable models;
  - visible focus;
  - live regions;
  - reduced-motion support.
- Deployment is gated by an allowlist (`ALLOWLIST.txt`), so only reviewed files can be published.

Run locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Contact

Research, technical, educational or workforce collaboration: use the form at [www.favrai.org/#contact](https://www.favrai.org/#contact). Additional materials are available on request and reviewed personally.

---

FAVR is an independently developed research and technology initiative.
© 2026 Arianna Zamora. All rights reserved. This repository is public for review. No license is granted to reuse the content, demonstrations or design without permission.

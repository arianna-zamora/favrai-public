/* FAVR AI — PUBLIC demonstration registry.
   Separate from the founder portal's private registry (founder portal: demos/library.js).
   Contains exactly the three supplied instructional experiences, as reviewed public copies.
   Feature lists below were confirmed by opening each file; see PUBLIC-EDITS.json and
   docs/PUBLIC-ASSET-INVENTORY.md for what changed from the originals. */
window.FAVR_PUBLIC_DEMOS = [
  {
    id: "price-of-peace",
    title: "The Price of Peace — Would the Founding Fathers Survive Panem?",
    path: "demos/price-of-peace.html",
    category: "Objective-Aligned Instructional Design",
    audience: "Students, educators, instructional designers, and researchers.",
    description: [
      "Explore government power, tyranny, liberty, and human rights through an interactive learning experience inspired by The Hunger Games.",
      "This experience demonstrates how a defined instructional objective can determine learning activities, accessibility supports, and the conditions under which students independently develop and demonstrate understanding."
    ],
    objective: "When does the preservation of human life become a justification for denying human rights, and who gets to make that decision?",
    objectiveLabel: "Unit question",
    concepts: ["Political and constitutional knowledge", "Conceptual comparisons", "Independent disciplinary reasoning", "Evidence-based evaluation", "Intentional non-use of generative AI", "Individualized accessibility", "Self-paced instructional delivery"],
    favr: {
      F: "Students acquire the political and constitutional knowledge required to understand the instructional concepts.",
      A: "Technology supports instructional access and delivery. Generative AI is intentionally excluded from designated independent thinking activities.",
      V: "Students evaluate evidence and apply disciplinary concepts to fictional political scenarios.",
      R: "Students independently explain their reasoning, justify conclusions, and account for their responses."
    },
    favrNote: "This is an application of FAVR to instructional design. Students do not complete an explicit FAVR audit in this lesson.",
    safeguards: ["No connection to AI or the internet for student work", "“I answered in my own words, without AI” checkbox", "Five day-by-day parts with written responses", "Submit what I have at any time"],
    languages: ["English", "English + Español (side by side)", "English + Português (side by side)"],
    accessibility: ["Text to speech / oral administration", "Preteach vocabulary and bilingual dictionary", "Emphasis on major points", "Sentence stems", "Spelling assistance", "Minimize distractions", "More line spacing", "High contrast", "Text size (3 levels)", "Color overlay (yellow, blue, pink, green)", "Pacing: on my own or with my class", "Autosave in this browser", "Save as PDF or download as a document"],
    dependencies: "Self-contained HTML. Seven optional film-clip links open on YouTube (external). Read-aloud uses voices installed on the device.",
    environment: "Self-paced, no AI.",
    transferability: "The same instructional design principles could inform professional training and workforce competency development: define the objective first, then decide which supports give access and which tasks a person must complete independently.",
    rights: "Independently designed instructional content using a fictional context. Not affiliated with or endorsed by the creators of The Hunger Games or any school district. Film-clip links and the collage image are pending rights review.",
    status: "Public copy prepared — requires founder approval (rights review)"
  },
  {
    id: "favr",
    title: "FAVR — Own Your Thinking",
    path: "demos/favr.html",
    category: "Cognitive Agency & Intentional AI Use",
    audience: "Students, employees, educators, researchers, and anyone using generative AI.",
    description: [
      "Learn how to determine what you need to know, where AI can help, how to evaluate its contributions, and how to retain responsibility for your work.",
      "This interactive instructional experience introduces individuals to applying the FAVR methodology to their own decisions when working with artificial intelligence."
    ],
    objective: "Apply Foundation, Augmentation, Verification and Responsibility to decisions about a college-essay draft.",
    objectiveLabel: "Lesson focus",
    concepts: ["Knowing before asking", "Intentional AI use", "Lateral reading", "Claim tracing", "Accept, adapt or reject", "Authorship record"],
    favr: {
      F: "Identify the knowledge, skills, and reasoning necessary for an objective.",
      A: "Determine where AI can appropriately support the task without replacing the human capabilities the objective is intended to develop.",
      V: "Trace information to sources and evaluate whether the evidence, context, and output support the intended purpose.",
      R: "Account for decisions, demonstrate understanding, and retain ownership of the work."
    },
    safeguards: ["Recall from memory before notes are shown", "First try locked before checks appear (“Lock my first try and show the checks”)", "Plan locked before AI feedback (“Lock my plan”)", "Coach Prompt for an approved AI tool, or built-in sample feedback", "Lateral reading and claim tracing", "Plan · Monitor · Evaluate prompts", "Exit ticket locked before the model is shown", "Authorship record with a text-matching code"],
    languages: ["English", "Español", "Português (Brasil)"],
    accessibility: ["Show English terms beside translations", "Vocabulary cards", "Read-aloud for directions and prompts", "Directions one step at a time", "Sentence starters", "Planning organizers", "One task at a time", "Bigger writing boxes", "Text size (4 levels)", "More line spacing", "High contrast", "Reduced distraction", "Autosave in this browser", "Download my work (.txt), backup and restore (.json), print / PDF"],
    dependencies: "Self-contained HTML. The optional Coach Prompt is copied into an AI tool of the visitor's choosing; the page itself never connects to AI. Read-aloud uses voices installed on the device.",
    environment: "Self-paced; optional AI step with a copy-ready prompt or built-in sample feedback.",
    transferability: "The same principles could support professional judgment, intentional AI delegation, research verification, workplace decision-making, and responsible use of AI-assisted tools. These are potential applications; workforce effectiveness has not been demonstrated.",
    status: "Public copy prepared — requires founder approval"
  },
  {
    id: "voice",
    title: "VOICE — Who Owns the Words and Ideas?",
    path: "demos/voice.html",
    category: "Human Authorship & Accountability",
    audience: "Students, employees, researchers, writers, and professionals.",
    description: [
      "When artificial intelligence helps you write, which parts of the work are still yours?",
      "VOICE helps individuals identify the different layers of authorship, distinguish their thinking from AI contributions, and evaluate whether their work accurately represents their own ideas."
    ],
    objective: "Use VOICE to trace who contributed each part of an AI-assisted passage, decide to Accept, Adapt or Reject each change, and explain the thinking without the page.",
    objectiveLabel: "Lesson objective",
    concepts: ["Viewpoint", "Observations", "Interpretation", "Construction", "Expression"],
    favr: {
      F: "Learn the five VOICE layers before applying them.",
      A: "Study one writer's AI revision; no AI tool is used during the lesson.",
      V: "Check each AI change against the writer's viewpoint and evidence.",
      R: "Accept, adapt or reject each change and explain the decision without the page."
    },
    favrNote: "VOICE supports accountable authorship within the broader FAVR methodology. It is not an AI detector, a plagiarism detector or an authorship certification system.",
    safeguards: ["No AI during the lesson", "Watch me think: a written think-aloud", "Plan · Monitor · Evaluate parts", "Accept / Adapt / Reject decisions with reasons", "Attempts recorded; first try kept", "Explain it without the page", "Exit ticket with read-aloud off"],
    languages: ["English", "Español", "Português (Brasil)"],
    accessibility: ["Show English terms beside translations", "Vocabulary cards", "Read-aloud for directions and prompts", "Directions one step at a time", "Sentence starters", "Planning organizers", "One task at a time", "Bigger writing boxes", "Text size (4 levels)", "More line spacing", "High contrast", "Reduced distraction", "Autosave in this browser", "Download (.txt), backup and restore (.json), print / PDF", "Start over"],
    dependencies: "Self-contained HTML. No AI connection. Read-aloud uses voices installed on the device.",
    environment: "Self-paced, no AI.",
    transferability: "Potential applications include professional emails, business reports, research papers, policy memoranda, organizational documentation, technical communication, and personal writing. These are potential applications, not validated outcomes.",
    status: "Public copy prepared — requires founder approval"
  }
];
/* localStorage keys the three demos use on this origin (for “Clear saved demo work”). */
window.FAVR_PUBLIC_DEMO_STORAGE = { exact: ["favr-l7-v1", "lesson8-voice-v1"], prefixes: ["apgov_"] };

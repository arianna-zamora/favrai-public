/* FAVR AI — public selected literature.
   A short, curated subset chosen from the founder's private literature register.
   Titles, authors, years and links are copied from that register (FAVR-0xx IDs kept
   for traceability). Relevance notes were written new for the public site; the
   private comparative notes are NOT included here.
   These sources are related research. None of them evaluates or validates FAVR. */
window.FAVR_PUBLIC_REFERENCES = {
  as_of: "2026-12-07",
  note: "Related research that informs FAVR's questions. None of these studies evaluates FAVR, and none establishes that FAVR is effective.",
  sources: [
    { reg: "FAVR-028", title: "Cognitive Offloading", author: "Risko & Gilbert", year: 2016,
      url: "https://doi.org/10.1016/j.tics.2016.07.002", topic: "Cognitive offloading", favr: ["A", "F"],
      relevance: "Describes how people use tools and the environment to reduce mental effort. FAVR asks which kinds of offloading fit a given objective and which would remove thinking the person is meant to build or keep." },
    { reg: "FAVR-025", title: "Ironies of Automation", author: "Bainbridge", year: 1983,
      url: "https://doi.org/10.1016/0005-1098(83)90046-8", topic: "Automation and human oversight", favr: ["F", "V"],
      relevance: "A classic account of how automating routine work can leave people less practised at the moments when they must step in. It frames why FAVR treats the knowledge needed for oversight as something to develop and keep." },
    { reg: "FAVR-032", title: "To Trust or to Think: Cognitive Forcing Functions Can Reduce Overreliance on AI", author: "Buçinca, Malaya & Gajos", year: 2021,
      url: "https://doi.org/10.1145/3449287", topic: "Overreliance on AI", favr: ["V"],
      relevance: "Tests interface designs that ask people to think before seeing an AI suggestion. It relates to FAVR's practice of recording a person's own attempt before assistance." },
    { reg: "FAVR-033", title: "Appropriate Reliance on AI Advice: Conceptualization and the Effect of Explanations", author: "Schemmer et al.", year: 2023,
      url: "https://doi.org/10.1145/3581641.3584066", topic: "Appropriate reliance", favr: ["V", "R"],
      relevance: "Defines appropriate reliance as accepting correct advice and rejecting incorrect advice. That distinction matches the accept, adapt or reject decisions FAVR asks people to justify." },
    { reg: "FAVR-031", title: "Guidelines for Human-AI Interaction", author: "Amershi et al.", year: 2019,
      url: "https://doi.org/10.1145/3290605.3300233", topic: "Human–AI interaction design", favr: ["A"],
      relevance: "A widely cited set of design guidelines for AI systems. It offers vocabulary for how an AI-enabled environment can signal what it can and cannot do." },
    { reg: "FAVR-022", title: "Meaningful Human Control over Autonomous Systems: A Philosophical Account", author: "Santoni de Sio & van den Hoven", year: 2018,
      url: "https://pubmed.ncbi.nlm.nih.gov/33500902/", topic: "Meaningful human control", favr: ["R"],
      relevance: "Argues that human control requires people who understand and can answer for a system's behaviour. FAVR's Responsibility principle asks a similar question of individual work." },
    { reg: "FAVR-009", title: "Generative AI without guardrails can harm learning", author: "Bastani et al.", year: 2025,
      url: "https://doi.org/10.1073/pnas.2422633122", topic: "Generative AI and learning", favr: ["F", "A"],
      relevance: "A field experiment in high school mathematics comparing unrestricted and guarded AI tutors, with later performance measured without AI. It supports separating assisted performance from independent performance." },
    { reg: "FAVR-010", title: "How AI assistance impacts the formation of coding skills", author: "Anthropic Societal Impacts", year: 2026,
      url: "https://www.anthropic.com/research/AI-assistance-coding-skills", topic: "AI and professional skill formation", favr: ["F", "R"],
      relevance: "A research report on how AI assistance relates to learning a new programming skill. It is relevant to FAVR's interest in what professionals can still do on their own. It is a company research report, not a peer-reviewed journal article." },
    { reg: "FAVR-013", title: "The Impact of Generative AI on Critical Thinking", author: "Lee et al.", year: 2025,
      url: "https://doi.org/10.1145/3706598.3713778", topic: "Critical thinking at work", favr: ["V"],
      relevance: "Surveys knowledge workers about when they apply critical thinking to generative AI output. It relates to FAVR's concern with checking becoming accepting." },
    { reg: "FAVR-027", title: "Test-enhanced learning: Taking memory tests improves long-term retention", author: "Roediger & Karpicke", year: 2006,
      url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x", topic: "Retrieval practice and retention", favr: ["F"],
      relevance: "Shows that practising recall improves long-term retention. It is the reason FAVR demonstrations ask learners to recall before they review notes." },
    { reg: "FAVR-034", title: "Universal Design for Learning Guidelines 3.0", author: "CAST", year: 2024,
      url: "https://udlguidelines.cast.org/", topic: "Accessible instructional design", favr: ["F", "A"],
      relevance: "A framework for offering multiple means of engagement, representation and expression. It informs FAVR's distinction between removing barriers and replacing the thinking an objective targets." },
    { reg: "FAVR-014", title: "AI Risk Management Framework (AI RMF 1.0)", author: "NIST", year: 2023,
      url: "https://www.nist.gov/itl/ai-risk-management-framework", topic: "Responsible AI governance", favr: ["R"],
      relevance: "A voluntary framework for managing AI risk across an organisation. It provides governance language for the organisational side of FAVR's Responsibility principle." },
    { reg: "FAVR-045", title: "When combinations of humans and AI are useful: A systematic review and meta-analysis", author: "Vaccaro, Almaatouq & Malone", year: 2024,
      url: "https://doi.org/10.1038/s41562-024-02024-1", topic: "Human–AI team performance", favr: ["A", "V"],
      relevance: "Finds that human–AI combinations do not always outperform the better of the two alone. It supports FAVR's view that the role of AI should depend on the task." },
    { reg: "FAVR-042", title: "Experimental evidence on the productivity effects of generative artificial intelligence", author: "Noy & Zhang", year: 2023,
      url: "https://doi.org/10.1126/science.adh2586", topic: "Generative AI at work", favr: ["A"],
      relevance: "An experiment on writing tasks showing productivity gains with generative AI. It is context for FAVR's point that output gains and independent competency are separate questions." }
  ]
};

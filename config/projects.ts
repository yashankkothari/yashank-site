import type { Project } from "@/config/types";

export const projectsSectionConfig = {
  title: "Projects",
  liveButtonLabel: "Visit",
  liveTooltip: "Open project",
  description: "Data and AI systems I have built, and one that real students use.",
  allProjectsLabel: "All projects",
  featuredActions: { docrag: "See how it works", notesaid: "See how it grew", truehire: "See how it works" } as Record<string, string>,
  caseStudyLabel: "Case study",
  statusLabels: { building: "In development", new: "New", shipped: "Live" },
};

export const homeProjectsConfig = {
  ids: ["docrag", "notesaid"],
  previews: {
    docrag: { src: "/img/projects/docrag-home.jpg", alt: "Document RAG pipeline: OCR, LayoutLMv3, hybrid FAISS retrieval, Gemini answer with citations" },
    notesaid: { src: "/img/projects/notesaid-home.jpg", alt: "NotesAid landing page with the Start Learning Now button" },
    truehire: { src: "/img/projects/truehire-home.jpg", alt: "TrueHire: résumé, LinkedIn and GitHub in, Gemini credibility score out" },
  } as Record<string, { src: string; alt: string }>,
};

export const projectsConfig: Project[] = [
  {
    id: "docrag",
    title: "Document RAG — Ask your lecture notes",
    description:
      "A RAG system that reads scanned notes and PDFs, layout included, and answers questions with page citations.",
    content:
      "## Problem\nStudy material is mostly scanned PDFs and photographed notes. Plain text search loses the structure: which table a number came from, which figure a question is about, which page to go back to. Most RAG demos skip that by assuming clean text.\n\n## What I built\nI built it twice. The first version was a straight pipeline: OCR, chunk, embed, FAISS, and a small local model (Flan-T5 or Phi-3) behind a Gradio chat. It worked, but it couldn't tell a table from a paragraph. The second version is a service:\n- **Ingestion:** PDFs are split into pages, run through Tesseract for words and bounding boxes, then through **LayoutLMv3**, which labels tables, figures and headings.\n- **Layout-aware chunking:** chunks follow the document's structure instead of a fixed token window, and keep their page and position as metadata.\n- **Two indexes:** text embeddings (all-MiniLM-L6-v2, 384 dimensions) and layout features go into separate **FAISS** indexes, switching to IVF once there's enough data.\n- **Hybrid retrieval:** a query is classified first. Questions about a table or figure lean on the layout index. Results are merged with weights (text 0.6, layout 0.4), reranked, and cut to the top 5.\n- **Generation:** **Gemini 2.5 Flash** streams the answer back with citations to the page and element it came from.\n- **Serving:** a **FastAPI** backend with a SQLite store, and a Streamlit front end with a document viewer that draws LayoutLM's boxes over each page.\n\n## What I learned\nRetrieval quality mattered more than the model. Most bad answers came from the wrong chunk, not a weak LLM, which is why the second version spends its effort on chunking and on deciding which index to trust. The next step is a proper evaluation set, so retrieval changes are measured instead of eyeballed.",
    image: "/img/projects/docrag-home.jpg",
    imageAlt: "Pipeline diagram: OCR, LayoutLMv3, text and layout FAISS indexes, hybrid retrieval, Gemini answer with citations",
    tags: ["RAG", "LayoutLMv3", "FAISS", "Gemini", "FastAPI", "Python"],
    metrics: [
      { icon: "chart", label: "Hybrid text + layout retrieval" },
      { icon: "users", label: "Answers cite the page" },
    ],
    year: 2025,
    status: "shipped",
    category: "AI engineering",
    order: 1,
    enabled: true,
  },
  {
    id: "sqlgrader",
    title: "SQL Grader — LLM grading for SQL assignments",
    description:
      "Grades a class's SQL submissions against a solution key with partial credit, then writes the results as CSV reports.",
    content:
      "## Problem\nGrading SQL by hand is slow, and checking for an exact match is unfair: there are many correct ways to write the same query. Teaching assistants needed something that gives partial credit and explains why.\n\n## What I built\n- **Parsing:** student submissions arrive as messy text files (\"Q1)\", \"1)\", \"Question 1:\"). A parser lines each answer up with the right question in the solution key.\n- **Grading:** each answer goes to **Gemini** with the reference query and a rubric covering logic, syntax, and equivalent approaches. It returns a score and specific feedback as structured output.\n- **Rate limits:** calls are paced to stay inside the free tier, so a class of 4 students × 12 questions (48 calls) runs in about four minutes for nothing.\n- **Reports:** three CSVs: a question-by-question breakdown, a grade summary with class statistics, and per-student feedback.\n- **Runs in Colab,** so a TA only needs to upload files and click run.\n\n## What I learned\nAn LLM judge needs a strict output format and a rubric, or its scores drift between runs. Pinning both made the grades consistent enough to compare across students.",
    image: "/img/projects/sqlgrader-home.jpg",
    imageAlt: "Pipeline diagram: solution key and submissions, parse and align, Gemini grading, CSV reports",
    tags: ["Python", "Gemini", "SQL", "LLM-as-judge", "Google Colab"],
    metrics: [
      { icon: "chart", label: "3 CSV reports per run" },
      { icon: "users", label: "48 answers in ~4 min" },
    ],
    year: 2025,
    status: "shipped",
    category: "Data + AI",
    order: 3,
    enabled: true,
  },
  {
    id: "notesaid",
    title: "NotesAid — Open-source study companion",
    description:
      "An open-source study companion that 2,700+ students found on their own.",
    content:
      "## Problem\nEvery semester, the same scramble: notes scattered across group chats, drives, and photos of whiteboards taken at bad angles. Students wanted one place to find the right material for the right subject, and they wanted it to work on a phone in a crowded bus.\n\n## What I built\nNotesAid organizes study material by course and module in a fast, searchable interface. It installs as a Progressive Web App, so it opens like a native app and keeps working when the connection drops.\n- **Next.js + React + TypeScript** front end, statically generated for speed.\n- **A content workflow** that lets new material be added without touching the app code, so updates can ship in minutes.\n- **PWA setup** with offline caching and a responsive layout tuned for phones.\n\n## Results\nThe beta launched on 24 February 2025. In a single semester it reached over 17,000 views and 2,700 unique users, who spent more than 1,500 hours in it combined. I then made it open source, and the project has received more than 60 pull requests from the community.",
    image: "/img/projects/notesaid-home.jpg",
    imageAlt: "NotesAid landing page with the Start Learning Now button",
    githubUrl: "https://github.com/yashankkothari/Notes-Aid",
    tags: ["Next.js", "React", "TypeScript", "PWA", "Open Source"],
    metrics: [
      { icon: "users", label: "2,700+ unique users" },
      { icon: "chart", label: "17,000+ views" },
    ],
    year: 2025,
    status: "shipped",
    category: "Open source",
    order: 4,
    enabled: true,
  },
  {
    id: "malnotware",
    title: "MalNotWare — Hybrid malware detector",
    description:
      "A browser extension that watches what you download, then watches what it does.",
    content:
      "## Problem\nMost people download a file and open it without a second thought. Signature-based antivirus catches known threats, but new or modified malware can slip past a hash lookup.\n\n## What I built\nMalNotWare combines two kinds of analysis and starts them automatically when a file is downloaded.\n- **Static analysis:** a custom browser extension catches the download and checks it against the **VirusTotal API** for known threats.\n- **Dynamic analysis:** suspicious files are executed inside an isolated **Docker** sandbox, where their behavior is monitored in real time.\n- **Containment:** the container isolates the file from the host, so running something dangerous only risks a disposable container.\n\n## Results\nThe result is a working hybrid detector. It flags known malware immediately and gives unknown files a second look based on what they actually do, not just what they look like.",
    image: "/img/projects/malnotware-home.jpg",
    imageAlt: "MalNotWare landing page: Detect Threats with Hybrid AI",
    githubUrl: "https://github.com/yashankkothari/Malnotware-Malware-Detection-with-AI-ML",
    tags: ["Docker", "VirusTotal API", "Browser Extension", "JavaScript"],
    metrics: [
      { icon: "chart", label: "Two analysis layers" },
      { icon: "users", label: "Real-time behavior monitoring" },
    ],
    year: 2025,
    status: "shipped",
    category: "Security",
    order: 6,
    enabled: false,
  },
  {
    id: "oncolytix",
    title: "OncoLytix — Lung CT screening app",
    description:
      "A phone app that reads lung CT scans and returns a prediction in seconds.",
    content:
      "## Problem\nReading CT scans takes trained specialists and time. I wanted to see how far a lightweight model on a mobile-friendly stack could go as a first-pass screening aid. It was built as a learning project, not a diagnostic tool.\n\n## What I built\n- **Model:** a MobileNetV2-based image classifier trained with MediaPipe Model Maker on lung CT images. MobileNetV2 is small enough to serve quickly without a heavy GPU.\n- **API:** a Flask REST service that handles image preprocessing, queues requests, and returns predictions in real time.\n- **App:** a cross-platform React Native (Expo) front end where a user uploads a scan and sees the result clearly.\n\n## Results\nThe classifier reached 87% accuracy on held-out CT scans, and the full loop runs end to end: upload, preprocessing, prediction, display.",
    image: "/img/projects/oncolytix-home.jpg",
    imageAlt: "OncoLytix app home screen on a phone: Lung Cancer Detection",
    githubUrl: "https://github.com/yashankkothari/Lung-Cancer-Detection-Using-ML",
    tags: ["MobileNetV2", "MediaPipe", "React Native", "Expo", "Flask"],
    metrics: [
      { icon: "chart", label: "87% accuracy" },
      { icon: "users", label: "iOS and Android" },
    ],
    year: 2025,
    status: "shipped",
    category: "Applied ML",
    order: 5,
    enabled: true,
  },
  {
    id: "truehire",
    title: "TrueHire — Résumé credibility checker",
    description:
      "An LLM desktop app that checks a candidate's résumé against their GitHub and scores how credible it is.",
    content:
      "## Problem\nRecruiters see inflated résumés, borrowed projects and timelines that don't line up, and real background checks are slow and expensive. We wanted a first pass that takes seconds.\n\n## What I built\nBuilt with a teammate for a hackathon.\n- **Inputs:** a résumé (PDF, DOC, DOCX or TXT), a LinkedIn export and a GitHub username.\n- **AI pipeline:** files are parsed and normalised, then sent to Google Gemini with prompts that ask it to check every claim against public GitHub activity.\n- **Output:** a structured credibility score with its reasoning, plus red flags such as suspicious projects, unsupported claims and timeline gaps.\n- **App:** an Electron desktop UI (Lit components) that streams Gemini's analysis to the recruiter as it arrives.\n\n## What I learned\nMost of the work was prompt design: getting the model to cite the evidence for each claim and return a fixed structure the UI can render, instead of a confident paragraph.",
    image: "/img/projects/truehire-home.jpg",
    imageAlt: "TrueHire: résumé, LinkedIn and GitHub in, Gemini credibility score out",
    githubUrl: "https://github.com/yashankkothari/TruHire",
    tags: ["Google Gemini", "Prompt Engineering", "Electron", "Lit"],
    metrics: [
      { icon: "chart", label: "3 sources cross-checked" },
      { icon: "users", label: "Streaming results" },
    ],
    year: 2025,
    status: "shipped",
    category: "Applied ML",
    order: 2,
    enabled: true,
  },
  {
    id: "aadhaar-redesign",
    title: "Aadhaar Portal Redesign — Accessible prototype",
    description:
      "An accessible, multilingual prototype of the UIDAI Aadhaar portal for people the current one leaves behind.",
    content:
      "## Problem\nThe Aadhaar portal is something every Indian needs, but it's hard to use for elderly citizens, rural and low-literacy users, people with visual impairments and anyone who doesn't read English comfortably.\n\n## What I built\n- **Language first:** the prototype opens on a language picker, in English, Hindi, Tamil, Telugu, Bengali and Marathi.\n- **Accessibility:** adjustable text size, a high-contrast mode, keyboard navigation, 44px touch targets and alt text throughout, aiming for WCAG 2.1 AA.\n- **Voice:** hover-to-speak text-to-speech, so people can hear the interface instead of reading it.\n- **Services:** step-by-step mock flows for downloading Aadhaar, updating details, booking an appointment, verifying a number, generating a Virtual ID and locking biometrics, with progress saved in local storage.",
    image: "/img/projects/aadhaar-home.jpg",
    imageAlt: "Accessible Aadhaar portal prototype",
    liveUrl:
      "https://raw.githack.com/yashankkothari/Aadhar-Folder/master/index.html",
    githubUrl: "https://github.com/yashankkothari/Aadhar-Folder",
    tags: ["React", "JavaScript", "WCAG 2.1", "Web Speech API", "Accessibility"],
    metrics: [
      { icon: "users", label: "6 languages, with voice help" },
      { icon: "chart", label: "WCAG 2.1 AA target" },
    ],
    year: 2025,
    status: "shipped",
    category: "Accessibility",
    order: 7,
    enabled: false,
  },
];

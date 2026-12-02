import { Project, Certificate, EducationItem, Endorsement } from '../types';

export const PERSONAL_INFO = {
  name: 'VINAY KUMAR',
  subtitle: 'GEN-AI',
  role: 'Generative AI Engineer | Python Developer',
  headline: 'Building intelligent, production-ready LLM applications with LangChain & FastAPI.',
  bio: 'Generative AI Engineer with a BCA degree and hands-on experience building LLM-powered applications. Designed a RAG pipeline over PDF documents with ChromaDB and Gemini, a multi-agent workflow with LangGraph and live web search, and an AI analytics tool with Streamlit dashboards. Skilled in Python, FastAPI, SQL, Prompt Engineering, and Git.',
  location: 'Noida, Uttar Pradesh, India',
  phone: '+91 9536258183',
  email: 'vinay9536kumar@gmail.com',
  githubUrl: 'https://github.com/vinay9536kumar-png',
  linkedinUrl: 'https://linkedin.com/in/vinay-kumar-772',
  cvUrl: '/assets/aistudio/Vinay_Kumar_CV_87af54a1.pdf',
  avatarUrl: 'https://lh3.googleusercontent.com/aida/AEtjO1XnIpB5ipGKhpfG5n3G_3wqeU3dr1XfA61QR5kEsHq9vS92Ktsk0fy9pNezX5whwMEjCIUQnn_kCnST6lmdEQYzwm6IAqQFccut9mVhvqWwp1TA6R--Jg1OAT7aGgFkfdK7uTS4ZZz6_KVzlW1C5vvb0l--vp9FZAh1ZHLXW0bcejHVegcDQ5hASJEV88jUFPEXTwiBdqnJ6_xyczHPpMSPKg6Q2McHp-MD3Woy5E1YddDV1mfcpWQL7WrLpN3fCtWKn4_87MCbuw',
  portraitUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAx94aY9HLukzNVBUfgVufyrSJgCQjoBEsMmYgukIhaOT57Di4x_4qCr8AYFsra4PdfvfzYdGBOzFTKT7V1XJXC-XpnCRpTSOT-674A2h3fFFqieaP1hobmpzShpVr03phihx7-_KKWNtFk2ND2PrgAS4E9kCJkf_cmTahDizqBfMCnGDLA-l2O6VaVZptsDJtcdrdQ4faI38ZDhDNgimIAGQGWKRzUB81QuWNbIJzw8S35gZLRI3nkWXU504mRgAMSUAY',
  statusTag: 'Available for AI Engineering Roles',
  coreNode: 'CORE_NODE::VINAY_KUMAR',
  systemStatus: 'AI_SYS_ACTIVE',
};

export const METRICS = [
  { value: '8+', label: 'AI Prototypes Built', colorClass: 'text-[#c3f5ff]' },
  { value: 'A++', label: 'Gen-AI Grade Awarded', colorClass: 'text-[#4edea3]' },
  { value: '100%', label: 'Prompt & Pipeline Focus', colorClass: 'text-[#F4F4F6]' },
  { value: 'Dehradun', label: 'Production Internship', colorClass: 'text-[#9cf0ff]' },
];

export const PROJECTS: Project[] = [
  {
    id: 'prj-rag-pdf',
    code: 'PRJ-01 // RAG PIPELINE',
    category: 'RAG PIPELINE',
    title: 'RAG PDF Chatbot',
    description:
      'Question-answering chatbot that extracts text from PDFs with PyMuPDF, splits it into semantic chunks, stores embeddings in ChromaDB, and answers questions using Gemini with source page references.',
    tags: ['Python', 'PyMuPDF', 'Sentence Transformers', 'ChromaDB', 'Gemini API'],
    metaKey: 'Vector Store',
    metaValue: 'ChromaDB + Citations',
    actionText: '[ Query PDF RAG -> ]',
    colorType: 'primary',
    isNew: true,
    githubUrl: 'https://github.com/vinay9536kumar-png/rag-chatbot',
    playground: {
      type: 'rag-pdf',
      headline: 'RAG PDF Document QA & Citation Engine',
      description:
        'Test semantic chunk retrieval with Sentence Transformers + ChromaDB and inspect Gemini-generated answers grounded with exact PDF page references.',
    },
  },
  {
    id: 'prj-multi-agent',
    code: 'PRJ-02 // LANGGRAPH AGENTS',
    category: 'LANGGRAPH AGENTS',
    title: 'Multi-Agent Research Assistant',
    description:
      'Two-agent LangGraph workflow featuring a Search Agent fetching live web results via DuckDuckGo and a Writer Agent using Gemini to synthesize structured, source-cited research reports.',
    tags: ['Python', 'LangGraph', 'LangChain', 'DuckDuckGo Search', 'Gemini API'],
    metaKey: 'Graph Nodes',
    metaValue: 'Search -> Writer',
    actionText: '[ Run Agents -> ]',
    colorType: 'secondary',
    isNew: true,
    githubUrl: 'https://github.com/vinay9536kumar-png/multi-agent-research',
    playground: {
      type: 'multi-agent',
      headline: 'LangGraph Two-Agent Research Orchestrator',
      description:
        'Observe stateful agent handoffs between the DuckDuckGo Search Agent and Gemini Writer Agent to compile cited research briefs.',
    },
  },
  {
    id: 'prj-feedback-analyzer',
    code: 'PRJ-03 // ANALYTICS & STREAMLIT',
    category: 'ANALYTICS & STREAMLIT',
    title: 'Customer Feedback Analyzer',
    description:
      'Automated feedback pipeline using Gemini to classify customer reviews by sentiment, extract primary complaints, export results to CSV, and visualize insights in an interactive Streamlit dashboard.',
    tags: ['Python', 'Pandas', 'Gemini API', 'Streamlit'],
    metaKey: 'Live App',
    metaValue: 'Streamlit Cloud',
    actionText: '[ Launch Analytics -> ]',
    colorType: 'primary',
    isNew: true,
    liveUrl: 'https://customer-feedback-analyzer-yhtlxngigwzewyhnxnqytk.streamlit.app/',
    playground: {
      type: 'feedback',
      headline: 'Gemini Sentiment & Complaint Extraction Dashboard',
      description:
        'Classify customer reviews with Gemini, inspect extracted root complaints, filter sentiment distributions, and export structured CSV datasets.',
    },
  },
  {
    id: 'prj-01',
    code: 'PRJ-04 // CONVERSATIONAL',
    category: 'CONVERSATIONAL',
    title: 'AI ChatBot',
    description:
      'Context-aware conversational agent equipped with sliding memory buffers, dynamic system prompts, and multi-turn persona grounding.',
    tags: ['Python', 'LangChain', 'FastAPI'],
    metaKey: 'Memory',
    metaValue: 'ConversationalBuffer',
    actionText: '[ Test Agent -> ]',
    colorType: 'primary',
    playground: {
      type: 'chatbot',
      headline: 'Interactive Conversational Agent Console',
      description:
        'Simulates a LangChain ConversationBufferMemory pipeline running with FastAPI async routing. Test contextual multi-turn memory recall.',
    },
  },
  {
    id: 'prj-02',
    code: 'PRJ-05 // ENTERPRISE TRIAGE',
    category: 'ENTERPRISE TRIAGE',
    title: 'AI Customer Supportbot',
    description:
      'Automated support triage and ticket resolution pipeline. Classifies inquiry intents, performs knowledge base semantic lookups, and auto-generates resolution steps.',
    tags: ['FastAPI', 'RAG', 'Vector DB'],
    metaKey: 'Accuracy',
    metaValue: '94.2% Triage',
    actionText: '[ Query Triage -> ]',
    colorType: 'secondary',
    playground: {
      type: 'supportbot',
      headline: 'Enterprise Support Triage & Intent Classifier',
      description:
        'Dispatches real-time intent classification, RAG semantic search across knowledge base docs, and automated ticket drafting.',
    },
  },
  {
    id: 'prj-03',
    code: 'PRJ-06 // AUDIO MODALITY',
    category: 'AUDIO MODALITY',
    title: 'AI Voice Assistant',
    description:
      'Low-latency speech-to-text pipeline orchestrating real-time audio input, LLM reasoning, and streaming synthesis for conversational voice interaction.',
    tags: ['Python', 'Whisper / STT', 'FastAPI'],
    metaKey: 'Latency',
    metaValue: '<650ms',
    actionText: '[ Run Audio Stream -> ]',
    colorType: 'primary',
    playground: {
      type: 'voice',
      headline: 'Audio Modality Stream & Whisper STT Pipeline',
      description:
        'Simulate incoming audio buffers, inspect streaming STT transcript chunks, and track real-time token inference latency.',
    },
  },
  {
    id: 'prj-04',
    code: 'PRJ-07 // DOCUMENT PARSING',
    category: 'DOCUMENT PARSING',
    title: 'AI Resume Analyzer',
    description:
      'Automated ATS extraction engine evaluating PDF resumes against target job descriptions, scoring skill matches, identifying gaps, and outputting structured feedback.',
    tags: ['LangChain', 'PyPDF', 'Streamlit'],
    metaKey: 'ATS Parsing',
    metaValue: 'JSON Spec',
    actionText: '[ View Analyzer -> ]',
    colorType: 'secondary',
    playground: {
      type: 'resume',
      headline: 'Automated ATS & Document Parsing Engine',
      description:
        'Parse unstructured candidate resumes against target job specs with LangChain extraction schemas and generate ATS fit metrics.',
    },
  },
  {
    id: 'prj-05',
    code: 'PRJ-08 // GENERATIVE ENGINE',
    category: 'GENERATIVE ENGINE',
    title: 'AI Content Generator',
    description:
      'Multi-modal content synthesis system enabling rapid draft expansion, structural rewriting, and style harmonization based on customizable prompt parameters and safety guardrails.',
    tags: ['Python', 'Prompt Eng', 'Gemini & Claude API', 'FastAPI Service'],
    metaKey: 'Output Modes',
    metaValue: 'Markdown, HTML, JSON',
    actionText: '[ Launch Studio -> ]',
    colorType: 'fixed',
    spanCols: 2,
    playground: {
      type: 'content',
      headline: 'Multi-Modal Generative Synthesis Studio',
      description:
        'Synthesize production-grade content with customizable system prompts, temperature dials, and multi-format outputs (Markdown, HTML, JSON).',
    },
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-modal-1',
    issuer: 'be10x',
    date: 'Oct 10, 2026',
    title: 'Certificate of Completion: AI Tools Workshop',
    description:
      'Certified in high-speed AI tools & Claude execution. Qualified to synthesize presentations in <5 min, analyze data in <30 min, and code/debug in <10 min.',
    metaKey: 'Signers',
    metaValue: 'A. Goenka & A. Kachave',
    badgeText: 'VERIFIED',
    badgeType: 'secondary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDBmT9WiLaYaE0Aevrui-WUFq-jsQGcp4qiAKWiWPpDl7yhDDvRjIlJGAtNE6EGThax8-hFx_M-pV4rBtHHrXAaTBudAKtL3Xc4IIz8xv14tforNWjckLFSlMRruNH3y-ju1V7GRw6CGiRJgQ1VnEv-VFgFY6v0XK5Wx7SLnGa6yfjcUgXnX7Et8tvd83PRK2gEJTqRGgTVry9WFRl-lT1lo8jLT6TjBo2e2akDAM4hYXhc6RY36ZM1znRq9cz8BzqjpsA',
    fullDetails: {
      recipient: 'Vinay Kumar',
      verifiedId: 'BE10X-AI-WORKSHOP-2026',
      signers: 'Aditya Goenka & Aditya Kachave (Co-Founders, be10x)',
      skillsVerified: [
        'AI Tools & Claude Prompt Workflows',
        'Data Analysis in <30 minutes',
        'Presentation Synthesis in <5 minutes',
        'Rapid Coding & Debugging with Gen-AI',
      ],
    },
  },
  {
    id: 'cert-modal-2',
    issuer: 'Briar Interactive (OPC)',
    date: 'Jun - Aug 2026',
    title: 'Certificate of Internship: Gen-AI',
    description:
      'Attests successful completion of industrial Generative AI internship at Dehradun office. Praised for work ethics, prompt architecture skills, and team dedication.',
    metaKey: 'CIN',
    metaValue: 'U72900UR2022OPC014798',
    badgeText: 'PRODUCTION INTERN',
    badgeType: 'secondary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDKGblyLhTEoCUGxesjoCaKGJ86FN_bUzc7JVRVLzyTd9I479afvHa-eSgVmBN9yXRKg1hxpCrgokl-h2e9gRb1GSJoqx1i7LQi9xkDpO-fGTfzvzZsq23xDKYRMsTWN6zyXGwy5gavZB2tsLdFUpg2PPj5-kL4z_Sic4ceAJy7ttF-2bXYvF_IKL6ZOCGqGGyXw7F8y2XtbUj7nW1bQUatUaLiJOBJjD7ZijM_yPxLaR4csMRJKj6XgJYYl_7uUS2Qid8',
    fullDetails: {
      recipient: 'Vinay Kumar',
      tenure: 'Jun 2026 – Aug 2026 (Dehradun, Uttarakhand)',
      verifiedId: 'BRIAR-GENAI-INT-2026',
      skillsVerified: [
        'End-to-End LLM Agent Prototyping',
        'FastAPI Microservice Backend Engineering',
        'High Token-Efficiency Prompt Pipelines',
        'Deterministic JSON Output Formatting',
      ],
    },
  },
  {
    id: 'cert-modal-3',
    issuer: 'IIST / Briar Interactive',
    date: 'Dec 2025 - May 2026',
    title: 'Accomplishment: Gen-AI Course',
    description:
      'Awarded Grade A++ across comprehensive Generative AI practical curricula spanning model architectures, prompt design, and production pipelines.',
    metaKey: 'Issued',
    metaValue: '02/06/2026',
    badgeText: 'GRADE: A++',
    badgeType: 'primary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCnDLmMWkeKAGxVLClCWtr_QqwKnbv8bItahh1zHHcClpNDNLh1UIlFdGCZq4TfXZjv6O_6IGL0sB2S2WSqADgfINpNzwyQ0LXkbOIjJ_-KNe4HATxtq_-cSNFxxrBZfkn8mRzeTkQUS0moYuA-sILo_AF5_J0lco302OeZD_0tJrl003slTK0wXaJi6Aiv5n46qmClnFpWkFJNKYSNkAvYw_utYyJHu0aiNrpOUUtCAOIiSKGQYSKb0BnHOwIVD6oQCRM',
    fullDetails: {
      recipient: 'Vinay Kumar',
      tenure: 'Dec 2025 – May 2026',
      verifiedId: 'IIST-BRIAR-GENAI-APP-991',
      skillsVerified: [
        'Advanced RAG & Vector DB Integration',
        'Autonomous Agents & State Preservation',
        'Token Budgeting & Output Normalization',
        'Performance Grade: A++ (Top Tier Honors)',
      ],
    },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    badge: 'GRADUATION (BCA)',
    badgeColor: 'text-[#c3f5ff]',
    period: 'Jul 2023 – Jun 2026',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Mahatma Jyotiba Phule Rohilkhand University – Bareilly',
    note: 'Major academic tenure in computer science, databases & AI.',
  },
  {
    id: 'edu-2',
    badge: 'SECONDARY',
    badgeColor: 'text-[#4edea3]',
    period: '2023',
    title: 'Intermediate Examination',
    institution: 'Maa Shanti Bai S V M IC – Jaitra',
    note: 'Completed higher secondary scientific coursework.',
  },
  {
    id: 'edu-3',
    badge: 'TRAINING INSTITUTE',
    badgeColor: 'text-[#9cf0ff]',
    period: 'Feb 2026 – Aug 2026',
    title: 'Generative AI Training',
    institution: 'BI Info Tech Training Institute',
    note: 'Intensive hands-on track in Prompt Engineering, FastAPI & LangChain.',
  },
];

export const ENDORSEMENTS: Endorsement[] = [
  {
    id: 'end-1',
    name: 'Briar Interactive Leadership',
    role: 'Founder & Engineering Management',
    quote:
      '“Vinay demonstrated remarkable curiosity and aptitude during his Gen-AI internship in Dehradun. He quickly translated prototype concepts into functional FastAPI microservices and displayed an impressive discipline in prompt optimization and LangChain pipeline structures.”',
    affiliation: 'Briar Interactive (OPC) Pvt. Ltd.',
    status: 'CONFIRMED',
    icon: 'format_quote',
    accentColor: 'text-[#c3f5ff]',
  },
  {
    id: 'end-2',
    name: 'be10x AI Innovation Mentors',
    role: 'Co-Founders & Workshop Leads',
    quote:
      '“During the intensive Claude and modern AI tool track, Vinay ranked among top participants in leveraging generative workflows for rapid analytics, automated presentation assembly, and rapid debugging. His speed with generative interfaces is truly exceptional.”',
    affiliation: 'be10x Certified Workshop Cohort',
    status: 'VERIFIED',
    icon: 'school',
    accentColor: 'text-[#4edea3]',
  },
];

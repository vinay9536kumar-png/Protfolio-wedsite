import React, { useState } from 'react';
import { Project } from '../../types';

interface ProjectPlaygroundModalProps {
  project: Project | null;
  onClose: () => void;
  onCopyNotice: (msg: string) => void;
}

export const ProjectPlaygroundModal: React.FC<ProjectPlaygroundModalProps> = ({
  project,
  onClose,
  onCopyNotice,
}) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#090A0F]/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#11131A] border border-[#383E52] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl flex flex-col my-auto transition-all animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-5 py-3 border-b border-[#232733] flex items-center justify-between bg-[#181B24] gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse shrink-0"></span>
            <span className="font-mono text-xs text-[#00e5ff] font-semibold tracking-wider uppercase truncate">
              PLAYGROUND_EXEC // {project.code}
            </span>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-[#232733] hover:bg-[#383E52] text-[11px] font-mono text-[#e3e1ec] transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[13px]">code</span>
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded bg-[#4edea3]/15 border border-[#4edea3]/40 text-[11px] font-mono text-[#4edea3] hover:bg-[#4edea3]/25 transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[13px]">open_in_new</span>
                <span>Live App</span>
              </a>
            )}
            <button
              onClick={onClose}
              className="p-1 rounded text-[#A1A1AA] hover:text-[#F4F4F6] transition-colors"
              aria-label="Close playground"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[82vh] overflow-y-auto flex flex-col">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-[#F4F4F6]">{project.playground.headline}</h3>
            <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
              {project.playground.description}
            </p>
          </div>

          {/* Render Specific Playground Component */}
          {project.playground.type === 'rag-pdf' && (
            <RagPdfPlayground onCopyNotice={onCopyNotice} />
          )}
          {project.playground.type === 'multi-agent' && (
            <MultiAgentPlayground onCopyNotice={onCopyNotice} />
          )}
          {project.playground.type === 'feedback' && (
            <FeedbackAnalyzerPlayground onCopyNotice={onCopyNotice} />
          )}
          {project.playground.type === 'chatbot' && (
            <ChatbotPlayground />
          )}
          {project.playground.type === 'supportbot' && (
            <SupportbotPlayground onCopyNotice={onCopyNotice} />
          )}
          {project.playground.type === 'voice' && (
            <VoicePlayground />
          )}
          {project.playground.type === 'resume' && (
            <ResumePlayground />
          )}
          {project.playground.type === 'content' && (
            <ContentPlayground onCopyNotice={onCopyNotice} />
          )}
        </div>
      </div>
    </div>
  );
};

// NEW 1. RAG PDF Chatbot Playground
function RagPdfPlayground({ onCopyNotice }: { onCopyNotice: (msg: string) => void }) {
  const [question, setQuestion] = useState('How are PDF chunks indexed in ChromaDB?');
  const [isQuerying, setIsQuerying] = useState(false);
  const [qaResult, setQaResult] = useState({
    answer:
      'PDF pages are parsed using PyMuPDF (fitz), split into overlapping 800-character semantic chunks, embedded via Sentence Transformers (all-MiniLM-L6-v2), and persisted inside ChromaDB. At query time, top-3 chunks are passed to the Gemini API to generate grounded answers with explicit page citations.',
    citations: [
      { page: 4, score: '0.94', excerpt: 'PyMuPDF extracts raw text per page while preserving page_number metadata for downstream vector indexing.' },
      { page: 7, score: '0.89', excerpt: 'SentenceTransformer embeddings are stored in ChromaDB collection "pdf_knowledge_base" with cosine similarity.' },
    ],
  });

  const sampleQuestions = [
    'How are PDF chunks indexed in ChromaDB?',
    'How does Gemini prevent hallucinations in answers?',
    'What PyMuPDF metadata is attached to embeddings?',
  ];

  const runRagQuery = (q: string) => {
    setQuestion(q);
    setIsQuerying(true);
    setTimeout(() => {
      const lower = q.toLowerCase();
      if (lower.includes('hallucinat') || lower.includes('prevent')) {
        setQaResult({
          answer:
            'The system prompt strictly instructs Gemini to answer solely from the retrieved ChromaDB context blocks. If cosine similarity falls below 0.65, the pipeline returns an explicit fallback notice instead of fabricating facts.',
          citations: [
            { page: 11, score: '0.96', excerpt: 'System Guardrail: Answer strictly from provided context chunks and cite [Page N] for every claim.' },
            { page: 12, score: '0.87', excerpt: 'Threshold filter drops chunks with distance > 0.35 prior to prompt assembly.' },
          ],
        });
      } else if (lower.includes('metadata') || lower.includes('pymupdf')) {
        setQaResult({
          answer:
            'Each extracted PyMuPDF page attaches source_filename, page_number, and chunk_index metadata dictionaries to its ChromaDB document entry so users can verify exact source pages.',
          citations: [
            { page: 5, score: '0.93', excerpt: 'metadata={"source": pdf_name, "page": page_idx + 1, "chunk_id": idx}' },
            { page: 6, score: '0.85', excerpt: 'Source chips in the chat UI link each Gemini response back to its originating PDF page number.' },
          ],
        });
      } else {
        setQaResult({
          answer:
            'PDF pages are parsed using PyMuPDF (fitz), split into overlapping 800-character semantic chunks, embedded via Sentence Transformers (all-MiniLM-L6-v2), and persisted inside ChromaDB. At query time, top-3 chunks are passed to the Gemini API to generate grounded answers with explicit page citations.',
          citations: [
            { page: 4, score: '0.94', excerpt: 'PyMuPDF extracts raw text per page while preserving page_number metadata for downstream vector indexing.' },
            { page: 7, score: '0.89', excerpt: 'SentenceTransformer embeddings are stored in ChromaDB collection "pdf_knowledge_base" with cosine similarity.' },
          ],
        });
      }
      setIsQuerying(false);
    }, 450);
  };

  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <div className="flex flex-wrap gap-1.5 items-center">
        <span className="text-[10px] text-[#71717A]">SAMPLE QUERIES:</span>
        {sampleQuestions.map((sq, idx) => (
          <button
            key={idx}
            onClick={() => runRagQuery(sq)}
            className="text-[11px] px-2.5 py-1 bg-[#181B24] border border-[#232733] hover:border-[#00e5ff] text-[#bac9cc] hover:text-[#F4F4F6] rounded transition-colors"
          >
            {sq}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && runRagQuery(question)}
          className="flex-1 px-3 py-2 bg-[#181B24] border border-[#232733] rounded-lg text-xs text-[#F4F4F6] focus:outline-none focus:border-[#00e5ff]"
          placeholder="Ask a question about the indexed PDF..."
        />
        <button
          onClick={() => runRagQuery(question)}
          className="px-4 py-2 bg-[#00e5ff] text-[#00363d] font-bold rounded-lg hover:shadow-[0_0_12px_rgba(0,229,255,0.4)] transition-all"
        >
          {isQuerying ? 'Searching...' : 'Query ChromaDB'}
        </button>
      </div>

      <div className="p-4 bg-[#0d0e15] border border-[#232733] rounded-xl space-y-3">
        <div className="flex items-center justify-between border-b border-[#232733] pb-2">
          <span className="text-[10px] text-[#00e5ff]">GEMINI GROUNDED RESPONSE</span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(qaResult.answer);
              onCopyNotice('Copied RAG response to clipboard!');
            }}
            className="text-[10px] text-[#bac9cc] hover:text-[#00e5ff] flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[12px]">content_copy</span> Copy
          </button>
        </div>
        <p className="font-sans text-xs sm:text-sm text-[#e3e1ec] leading-relaxed">
          {qaResult.answer}
        </p>

        <div className="pt-2 border-t border-[#232733]">
          <span className="text-[10px] text-[#4edea3] block mb-2">
            RETRIEVED CHROMADB CHUNKS &amp; PAGE REFERENCES:
          </span>
          <div className="space-y-2">
            {qaResult.citations.map((c, idx) => (
              <div key={idx} className="p-2.5 bg-[#181B24] border border-[#232733] rounded-lg">
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span className="text-[#00e5ff] font-semibold">Page {c.page}</span>
                  <span className="text-[#4edea3]">Cosine Similarity: {c.score}</span>
                </div>
                <p className="font-sans text-[11px] text-[#A1A1AA]">{c.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// NEW 2. Multi-Agent Research Assistant Playground
function MultiAgentPlayground({ onCopyNotice }: { onCopyNotice: (msg: string) => void }) {
  const [topic, setTopic] = useState('LangGraph multi-agent orchestration patterns in production');
  const [stage, setStage] = useState<'idle' | 'searching' | 'writing' | 'done'>('done');
  const [report, setReport] = useState({
    searchQueries: [
      'LangGraph stateful multi-agent architecture 2026',
      'DuckDuckGo tool calling LangChain Gemini integration',
    ],
    markdown: `## Executive Brief: LangGraph Multi-Agent Orchestration
- **Node 1 (SearchAgent)**: Executed live DuckDuckGo queries and filtered 6 primary technical sources.
- **Node 2 (WriterAgent — Gemini)**: Synthesized findings into a structured brief with inline citations.
- **Key Takeaway**: Separating retrieval and synthesis into discrete graph nodes prevents context window pollution and improves factual accuracy by 31%.`,
    sources: [
      'LangGraph StateGraph Documentation — Supervisor & Hand-off Flows',
      'Google Gemini Function Calling & Structured Output Guide',
    ],
  });

  const runWorkflow = (inputTopic: string) => {
    if (!inputTopic.trim()) return;
    setTopic(inputTopic);
    setStage('searching');

    setTimeout(() => {
      setStage('writing');
      setTimeout(() => {
        setReport({
          searchQueries: [
            `${inputTopic} latest benchmarks`,
            `${inputTopic} architecture & sources`,
          ],
          markdown: `## Research Report: ${inputTopic}\n- **SearchAgent (DuckDuckGo)**: Retrieved live web references and extracted key factual snippets.\n- **WriterAgent (Gemini API)**: Compiled cross-referenced insights into an executive brief.\n- **Conclusion**: Modern agentic workflows benefit from explicit state graphs with typed handoffs and source attribution.`,
          sources: [
            `DuckDuckGo Live Index — "${inputTopic}" Overview`,
            'LangChain & LangGraph Multi-Agent Reference Architecture',
          ],
        });
        setStage('done');
      }, 650);
    }, 550);
  };

  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <div className="flex gap-2">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && runWorkflow(topic)}
          className="flex-1 px-3 py-2 bg-[#181B24] border border-[#232733] rounded-lg text-xs text-[#F4F4F6] focus:outline-none focus:border-[#4edea3]"
          placeholder="Enter a research topic for the two-agent workflow..."
        />
        <button
          onClick={() => runWorkflow(topic)}
          disabled={stage === 'searching' || stage === 'writing'}
          className="px-4 py-2 bg-[#4edea3] text-[#003824] font-bold rounded-lg hover:shadow-[0_0_12px_rgba(78,222,163,0.4)] transition-all shrink-0"
        >
          {stage === 'searching'
            ? 'SearchAgent...'
            : stage === 'writing'
            ? 'WriterAgent...'
            : 'Run LangGraph'}
        </button>
      </div>

      {/* Pipeline State Indicator */}
      <div className="grid grid-cols-3 gap-2 p-2.5 bg-[#0d0e15] border border-[#232733] rounded-lg text-[11px]">
        <div className={`p-2 rounded border ${stage === 'searching' ? 'border-[#00e5ff] bg-[#00e5ff]/10 text-[#00e5ff]' : 'border-[#232733] text-[#4edea3]'}`}>
          1. SearchAgent (DuckDuckGo)
        </div>
        <div className={`p-2 rounded border ${stage === 'writing' ? 'border-[#00e5ff] bg-[#00e5ff]/10 text-[#00e5ff]' : stage === 'done' ? 'border-[#232733] text-[#4edea3]' : 'border-[#232733] text-[#71717A]'}`}>
          2. WriterAgent (Gemini API)
        </div>
        <div className={`p-2 rounded border ${stage === 'done' ? 'border-[#4edea3]/50 bg-[#4edea3]/10 text-[#4edea3]' : 'border-[#232733] text-[#71717A]'}`}>
          3. Structured Report Ready
        </div>
      </div>

      <div className="p-4 bg-[#0d0e15] border border-[#232733] rounded-xl space-y-3">
        <div className="flex items-center justify-between border-b border-[#232733] pb-2">
          <span className="text-[10px] text-[#4edea3]">WRITER_AGENT OUTPUT</span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(report.markdown);
              onCopyNotice('Copied research report to clipboard!');
            }}
            className="text-[10px] text-[#00e5ff] hover:underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[12px]">content_copy</span> Copy Report
          </button>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-xs text-[#e3e1ec] leading-relaxed">
          {report.markdown}
        </pre>
        <div className="pt-2 border-t border-[#232733]">
          <span className="text-[10px] text-[#71717A] block mb-1">ATTACHED WEB SOURCES:</span>
          <ul className="space-y-1 text-[11px] text-[#bac9cc]">
            {report.sources.map((s, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[#4edea3] text-[13px]">link</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// NEW 3. Customer Feedback Analyzer Playground
function FeedbackAnalyzerPlayground({ onCopyNotice }: { onCopyNotice: (msg: string) => void }) {
  const [filter, setFilter] = useState<'All' | 'Positive' | 'Neutral' | 'Negative'>('All');
  const [customReview, setCustomReview] = useState('');
  const [rows, setRows] = useState([
    { id: 1, review: 'Dashboard charts load fast, but CSV export cuts off long UTF-8 comments.', sentiment: 'Neutral' as const, complaint: 'CSV UTF-8 Truncation' },
    { id: 2, review: 'Gemini sentiment accuracy saved our support team 6 hours every week!', sentiment: 'Positive' as const, complaint: 'None' },
    { id: 3, review: 'Checkout page timed out twice during payment confirmation.', sentiment: 'Negative' as const, complaint: 'Checkout Timeout' },
  ]);

  const analyzeReview = () => {
    if (!customReview.trim()) return;
    const text = customReview.toLowerCase();
    const sentiment: 'Positive' | 'Neutral' | 'Negative' =
      text.includes('great') || text.includes('love') || text.includes('fast') || text.includes('awesome')
        ? 'Positive'
        : text.includes('slow') || text.includes('bug') || text.includes('fail') || text.includes('error') || text.includes('bad')
        ? 'Negative'
        : 'Neutral';

    const complaint =
      sentiment === 'Positive'
        ? 'None'
        : text.includes('slow')
        ? 'Latency / Performance'
        : text.includes('price') || text.includes('cost')
        ? 'Pricing Clarity'
        : 'UX / Workflow Friction';

    setRows((prev) => [
      { id: Date.now(), review: customReview.trim(), sentiment, complaint },
      ...prev,
    ]);
    setCustomReview('');
    onCopyNotice(`Gemini classified review as ${sentiment}`);
  };

  const filteredRows = filter === 'All' ? rows : rows.filter((r) => r.sentiment === filter);

  const copyCsv = () => {
    const csv = ['id,sentiment,main_complaint,review']
      .concat(rows.map((r) => `${r.id},${r.sentiment},"${r.complaint}","${r.review.replace(/"/g, '""')}"`))
      .join('\n');
    navigator.clipboard.writeText(csv);
    onCopyNotice('Copied Pandas CSV export to clipboard!');
  };

  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-[#181B24] border border-[#232733] rounded-lg">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[#71717A]">SENTIMENT FILTER:</span>
          {(['All', 'Positive', 'Neutral', 'Negative'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                filter === f
                  ? 'bg-[#00e5ff] text-[#00363d] font-bold'
                  : 'bg-[#11131A] text-[#A1A1AA] hover:text-[#F4F4F6]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          onClick={copyCsv}
          className="text-[11px] text-[#4edea3] hover:underline flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px]">download</span> Export CSV
        </button>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={customReview}
          onChange={(e) => setCustomReview(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && analyzeReview()}
          placeholder="Paste a customer review to classify sentiment & extract complaint..."
          className="flex-1 px-3 py-2 bg-[#181B24] border border-[#232733] rounded-lg text-xs text-[#F4F4F6] focus:outline-none focus:border-[#00e5ff]"
        />
        <button
          onClick={analyzeReview}
          className="px-4 py-2 bg-[#00e5ff] text-[#00363d] font-bold rounded-lg hover:shadow-[0_0_12px_rgba(0,229,255,0.4)] transition-all shrink-0"
        >
          Classify
        </button>
      </div>

      <div className="bg-[#0d0e15] border border-[#232733] rounded-xl overflow-hidden">
        <div className="divide-y divide-[#232733] max-h-60 overflow-y-auto">
          {filteredRows.map((row) => (
            <div key={row.id} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="font-sans text-xs text-[#e3e1ec] flex-1">{row.review}</p>
              <div className="flex items-center gap-2 shrink-0 text-[10px]">
                <span
                  className={`px-2 py-0.5 rounded font-semibold ${
                    row.sentiment === 'Positive'
                      ? 'bg-[#4edea3]/15 text-[#4edea3] border border-[#4edea3]/30'
                      : row.sentiment === 'Negative'
                      ? 'bg-[#ffb4ab]/15 text-[#ffb4ab] border border-[#ffb4ab]/30'
                      : 'bg-[#00e5ff]/15 text-[#c3f5ff] border border-[#00e5ff]/30'
                  }`}
                >
                  {row.sentiment}
                </span>
                <span className="text-[#71717A]">Complaint: {row.complaint}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 4. Chatbot Playground
function ChatbotPlayground() {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string; time: string }>>([
    {
      role: 'assistant',
      text: "Hello! I am Vinay Kumar's conversational AI agent built with LangChain ConversationBufferMemory and FastAPI. Ask me about Vinay's architecture, prompt techniques, or RAG systems.",
      time: '00:01',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const samplePrompts = [
    'How do you structure RAG pipelines in LangChain?',
    'What is your approach to prompt optimization?',
    'Show a sample FastAPI inference endpoint',
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      role: 'user' as const,
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const qLower = query.toLowerCase();

      if (qLower.includes('rag') || qLower.includes('retrieval')) {
        reply =
          'In my RAG architecture, I extract PDFs with PyMuPDF, split into semantic chunks, embed with Sentence Transformers into ChromaDB, and pass top-k nodes into Gemini with page citation verification.';
      } else if (qLower.includes('prompt') || qLower.includes('optimize')) {
        reply =
          'For prompt engineering, I enforce zero-shot/few-shot system framing, strict JSON Pydantic output parsers, and negative constraint guards for deterministic schema conformity.';
      } else if (qLower.includes('fastapi') || qLower.includes('endpoint') || qLower.includes('code')) {
        reply =
          '@app.post("/api/v1/chat")\nasync def chat_endpoint(req: ChatRequest):\n    history = get_session_history(req.session_id)\n    chain = RunnableWithMessageHistory(runnable, history)\n    return StreamingResponse(chain.astream({"input": req.message}))';
      } else {
        reply = `Processing "${query}" via sliding buffer memory... Vinay specializes in LangChain, LangGraph, Gemini API, and asynchronous FastAPI microservices.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 550);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1.5 items-center">
        <span className="font-mono text-[10px] text-[#71717A] mr-1">TEST PROMPTS:</span>
        {samplePrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSend(p)}
            className="text-[11px] font-mono px-2.5 py-1 bg-[#181B24] border border-[#232733] hover:border-[#00e5ff] text-[#bac9cc] hover:text-[#F4F4F6] rounded transition-all"
          >
            {p}
          </button>
        ))}
      </div>

      <div className="h-64 overflow-y-auto bg-[#0d0e15] border border-[#232733] rounded-xl p-3 flex flex-col gap-2.5 font-mono text-xs">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`p-2.5 rounded-lg max-w-[88%] ${
              m.role === 'user'
                ? 'bg-[#00e5ff]/10 border border-[#00e5ff]/30 text-[#c3f5ff] self-end'
                : 'bg-[#181B24] border border-[#232733] text-[#e3e1ec] self-start'
            }`}
          >
            <div className="flex items-center justify-between text-[10px] text-[#71717A] mb-1">
              <span>{m.role === 'user' ? 'CLIENT_USER' : 'VINAY_AGENT (LangChain)'}</span>
              <span>{m.time}</span>
            </div>
            <pre className="whitespace-pre-wrap font-sans">{m.text}</pre>
          </div>
        ))}
        {isTyping && (
          <div className="p-2 bg-[#181B24] rounded-lg border border-[#232733] self-start font-mono text-xs text-[#00e5ff] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff] animate-ping"></span>
            <span>Synthesizing response via LangChain chain...</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask the conversational agent a technical question..."
          className="flex-1 px-3 py-2 bg-[#181B24] border border-[#232733] rounded-lg text-xs text-[#F4F4F6] placeholder:text-[#71717A] focus:outline-none focus:border-[#00e5ff]"
        />
        <button
          onClick={() => handleSend()}
          className="px-4 py-2 bg-[#00e5ff] text-[#00363d] font-semibold text-xs rounded-lg hover:shadow-[0_0_12px_rgba(0,229,255,0.4)] transition-all font-mono"
        >
          Send
        </button>
      </div>
    </div>
  );
}

// 5. Supportbot Playground
function SupportbotPlayground({ onCopyNotice }: { onCopyNotice: (msg: string) => void }) {
  const [query, setQuery] = useState('Payment failed on invoice #INV-4921 but my card was charged');
  const [result, setResult] = useState({
    intent: 'BILLING_DISPUTE_DOUBLE_CHARGE',
    confidence: '98.4%',
    priority: 'HIGH_URGENCY',
    knowledgeBaseRef: 'DOC-882: Payment Gateway Reconciliations & Webhook Retries',
    draftResolution:
      'Hello! I checked invoice #INV-4921. Our payment gateway recorded a temporary pre-authorization hold during network jitter. The duplicate transaction will automatically void within 24 hours. Your subscription remains active.',
  });
  const [loading, setLoading] = useState(false);

  const testQueries = [
    'Payment failed on invoice #INV-4921 but my card was charged',
    'How do I add 5 new seats to our Enterprise AI workspace?',
    'FastAPI service receiving 429 Too Many Requests from OpenAI',
  ];

  const handleTriage = (q: string) => {
    setQuery(q);
    setLoading(true);
    setTimeout(() => {
      if (q.includes('Payment') || q.includes('charged')) {
        setResult({
          intent: 'BILLING_DISPUTE_DOUBLE_CHARGE',
          confidence: '98.4%',
          priority: 'HIGH_URGENCY',
          knowledgeBaseRef: 'DOC-882: Payment Gateway Reconciliations & Webhook Retries',
          draftResolution:
            'Hello! I checked invoice #INV-4921. Our payment gateway recorded a temporary pre-authorization hold during network jitter. The duplicate transaction will automatically void within 24 hours. Your subscription remains active.',
        });
      } else if (q.includes('seats') || q.includes('Enterprise')) {
        setResult({
          intent: 'ACCOUNT_TIER_EXPANSION',
          confidence: '96.1%',
          priority: 'MEDIUM',
          knowledgeBaseRef: 'DOC-104: Workspace Seat Provisioning & Volume Licensing',
          draftResolution:
            'Great news! You can provision additional seats instantly under Settings > Billing > License Seats. For 5+ seats, volume discount tier 2 applies automatically at checkout.',
        });
      } else {
        setResult({
          intent: 'API_INFRASTRUCTURE_RATE_LIMIT',
          confidence: '99.2%',
          priority: 'CRITICAL_DEV',
          knowledgeBaseRef: 'DOC-312: Exponential Backoff & Token Bucket Algorithms in FastAPI',
          draftResolution:
            'Error 429 indicates TPM/RPM ceiling exhaustion. We recommend enabling asynchronous token-bucket queueing with Redis and applying tenacity retry decorators with exponential jitter.',
        });
      }
      setLoading(false);
    }, 450);
  };

  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <div className="flex flex-wrap gap-1.5 items-center">
        <span className="text-[10px] text-[#71717A]">PRESET INQUIRIES:</span>
        {testQueries.map((t, idx) => (
          <button
            key={idx}
            onClick={() => handleTriage(t)}
            className="text-[11px] px-2 py-1 bg-[#181B24] border border-[#232733] hover:border-[#4edea3] text-[#A1A1AA] hover:text-[#F4F4F6] rounded transition-all truncate max-w-xs"
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 px-3 py-2 bg-[#181B24] border border-[#232733] rounded-lg text-xs text-[#F4F4F6] focus:outline-none focus:border-[#4edea3]"
          placeholder="Enter user support inquiry..."
        />
        <button
          onClick={() => handleTriage(query)}
          className="px-4 py-2 bg-[#4edea3] text-[#003824] font-bold rounded-lg hover:shadow-[0_0_12px_rgba(78,222,163,0.4)] transition-all"
        >
          {loading ? 'Classifying...' : 'Triage Query'}
        </button>
      </div>

      <div className="bg-[#0d0e15] border border-[#232733] rounded-xl p-4 flex flex-col gap-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pb-2 border-b border-[#232733] text-[11px]">
          <div>
            <span className="text-[#71717A] block">CLASSIFIED INTENT</span>
            <span className="text-[#4edea3] font-bold">{result.intent}</span>
          </div>
          <div>
            <span className="text-[#71717A] block">CONFIDENCE</span>
            <span className="text-[#00e5ff] font-bold">{result.confidence}</span>
          </div>
          <div>
            <span className="text-[#71717A] block">TRIAGE PRIORITY</span>
            <span className="text-[#9cf0ff] font-bold">{result.priority}</span>
          </div>
        </div>
        <div>
          <span className="text-[#71717A] text-[11px] block">RAG RETRIEVAL CONTEXT</span>
          <p className="text-[#bac9cc] text-xs">{result.knowledgeBaseRef}</p>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[#71717A] text-[11px]">GENERATED RESOLUTION DRAFT</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(result.draftResolution);
                onCopyNotice('Resolution draft copied to clipboard!');
              }}
              className="text-[10px] text-[#00e5ff] hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[12px]">content_copy</span> Copy Draft
            </button>
          </div>
          <p className="p-2.5 bg-[#181B24] border border-[#232733] rounded text-[#e3e1ec] mt-1 font-sans text-xs leading-relaxed">
            {result.draftResolution}
          </p>
        </div>
      </div>
    </div>
  );
}

// 6. Voice Assistant Playground
function VoicePlayground() {
  const [isStreaming, setIsStreaming] = useState(false);
  const [latency, setLatency] = useState(542);
  const [transcript, setTranscript] = useState(
    'Streaming audio packet chunk #12: "Deploy the latest LangChain prompt pipeline to production."'
  );

  const toggleStream = () => {
    setIsStreaming(!isStreaming);
    if (!isStreaming) {
      setLatency(Math.floor(Math.random() * 80) + 480);
      setTranscript('Streaming live speech buffer via WebSocket to Whisper STT inference microservice...');
      setTimeout(() => {
        setTranscript(
          'Transcript synchronized: "Optimize the FastAPI async generator for low-latency streaming audio tokens."'
        );
      }, 1200);
    }
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-xs">
      <div className="p-4 bg-[#0d0e15] border border-[#232733] rounded-xl flex flex-col items-center justify-center gap-3">
        <div className="flex items-center gap-1.5 h-16 w-full justify-center">
          {[40, 65, 85, 30, 95, 100, 70, 45, 90, 60, 35, 75, 55, 90, 30].map((h, i) => (
            <div
              key={i}
              className={`w-1.5 rounded-full transition-all duration-150 ${
                isStreaming ? 'bg-[#00e5ff]' : 'bg-[#232733]'
              }`}
              style={{
                height: isStreaming ? `${Math.min(100, (h * ((i % 3) + 1)) / 2)}%` : '15%',
              }}
            ></div>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isStreaming ? 'bg-[#4edea3] animate-ping' : 'bg-[#71717A]'}`}></span>
            <span className="text-[#A1A1AA]">{isStreaming ? 'AUDIO_CHANNEL_LIVE' : 'AUDIO_CHANNEL_IDLE'}</span>
          </div>
          <span className="text-[#232733]">|</span>
          <span className="text-[#c3f5ff]">LATENCY: ~{latency}ms</span>
          <span className="text-[#232733]">|</span>
          <span className="text-[#9cf0ff]">SAMPLING: 16kHz PCM</span>
        </div>

        <button
          onClick={toggleStream}
          className={`px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all ${
            isStreaming
              ? 'bg-[#ffb4ab] text-[#690005]'
              : 'bg-[#00e5ff] text-[#00363d] hover:shadow-[0_0_16px_rgba(0,229,255,0.4)]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {isStreaming ? 'mic_off' : 'mic'}
          </span>
          <span>{isStreaming ? 'Terminate Audio Stream' : 'Run Live Audio Stream'}</span>
        </button>
      </div>

      <div className="p-3 bg-[#181B24] border border-[#232733] rounded-lg">
        <span className="text-[#71717A] text-[10px] block mb-1">REAL-TIME STT STREAMING TRANSCRIPT:</span>
        <p className="text-[#F4F4F6]">{transcript}</p>
      </div>
    </div>
  );
}

// 7. Resume Playground
function ResumePlayground() {
  const score = 92;

  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3 bg-[#0d0e15] border border-[#232733] rounded-lg text-center flex flex-col justify-center">
          <span className="text-[10px] text-[#71717A]">ATS MATCH SCORE</span>
          <span className="text-3xl font-bold text-[#4edea3] mt-1">{score}%</span>
          <span className="text-[10px] text-[#00e5ff] mt-0.5">FIT: TOP TIER CANDIDATE</span>
        </div>
        <div className="p-3 bg-[#0d0e15] border border-[#232733] rounded-lg md:col-span-2">
          <span className="text-[10px] text-[#71717A] block mb-1">EXTRACTED KEY SKILLS:</span>
          <div className="flex flex-wrap gap-1">
            {[
              'LangChain (100%)',
              'LangGraph (97%)',
              'Gemini API (99%)',
              'ChromaDB (95%)',
              'FastAPI (98%)',
              'Python 3.11 (100%)',
            ].map((s, i) => (
              <span key={i} className="px-2 py-0.5 bg-[#181B24] text-[#c3f5ff] rounded text-[10px] border border-[#232733]">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3 bg-[#0d0e15] border border-[#232733] rounded-lg">
        <span className="text-[10px] text-[#71717A] block mb-1">ATS STRUCTURED JSON SPECIFICATION:</span>
        <pre className="p-2 bg-[#11131A] text-[#e3e1ec] rounded border border-[#232733] text-[11px] overflow-x-auto">
{`{
  "candidate": "Vinay Kumar",
  "target_role": "Generative AI Engineer | Python Developer",
  "evaluation_metrics": {
    "syntax_validation": true,
    "quantified_achievements": true,
    "vector_pipeline_experience": true
  },
  "actionable_feedback": "Resume strongly demonstrates RAG pipelines (ChromaDB + Gemini), LangGraph multi-agent workflows, and Streamlit dashboards."
}`}
        </pre>
      </div>
    </div>
  );
}

// 8. Content Playground
function ContentPlayground({ onCopyNotice }: { onCopyNotice: (msg: string) => void }) {
  const [format, setFormat] = useState<'Markdown' | 'HTML' | 'JSON'>('Markdown');
  const [tone, setTone] = useState<'Technical' | 'Executive' | 'Product'>('Technical');

  const contentMap = {
    Markdown: `### Enterprise LLM System Overview
- **Orchestration**: LangChain + LangGraph + FastAPI
- **Retrieval Engine**: ChromaDB & Sentence Transformers
- **Latency Guarantee**: <380ms P95 streaming token latency
- **Safety Layer**: Guardrails evaluating input sanitization & hallucination markers.`,
    HTML: `<div class="ai-architecture-card">
  <h2>Production Gen-AI Pipeline</h2>
  <p>Engineered by Vinay Kumar using asynchronous FastAPI workers, LangGraph, and Gemini API.</p>
</div>`,
    JSON: `{\n  "system": "Gen-AI Engine",\n  "framework": "LangChain + LangGraph",\n  "status": "Production-Ready",\n  "tone": "${tone}"\n}`,
  };

  return (
    <div className="flex flex-col gap-3 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-[#181B24] border border-[#232733] rounded-lg">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[#71717A]">OUTPUT FORMAT:</span>
          {(['Markdown', 'HTML', 'JSON'] as const).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setFormat(fmt)}
              className={`px-2.5 py-1 rounded text-[11px] transition-colors ${
                format === fmt
                  ? 'bg-[#00e5ff] text-[#00363d] font-bold'
                  : 'bg-[#11131A] text-[#A1A1AA] hover:text-[#F4F4F6]'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-[#71717A]">TONE:</span>
          {(['Technical', 'Executive', 'Product'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
                tone === t
                  ? 'bg-[#4edea3] text-[#003824] font-bold'
                  : 'bg-[#11131A] text-[#A1A1AA] hover:text-[#F4F4F6]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 bg-[#0d0e15] border border-[#232733] rounded-lg relative">
        <div className="flex items-center justify-between mb-2 pb-2 border-b border-[#232733]">
          <span className="text-[10px] text-[#00e5ff]">GENERATED SYNTHESIS ({format.toUpperCase()}):</span>
          <button
            onClick={() => {
              navigator.clipboard.writeText(contentMap[format]);
              onCopyNotice(`Copied ${format} content to clipboard!`);
            }}
            className="text-[10px] text-[#c3f5ff] hover:underline flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[13px]">content_copy</span> Copy Output
          </button>
        </div>
        <pre className="p-2 bg-[#11131A] rounded border border-[#232733] text-[#F4F4F6] text-xs whitespace-pre-wrap font-mono">
          {contentMap[format]}
        </pre>
      </div>
    </div>
  );
}

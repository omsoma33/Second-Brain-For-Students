import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Brain, Code, FlaskConical, Zap, Target,
  ChevronRight, ChevronDown, Menu, X, Flame,
  Lightbulb, Loader2, Copy, RefreshCw, Trash2, ArrowRight, BookMarked,
  ListChecks, FileText, HelpCircle, Layers, GitBranch,
  Sigma, Atom, Binary, Check
} from 'lucide-react';

/* ===================== CURRICULUM DATA ===================== */

const SUBJECTS = [
  {
    id: 'calculus',
    name: 'Calculus',
    short: 'CAL',
    icon: Sigma,
    color: '#d9f266',
    tagline: 'The mathematics of change',
    chapters: [
      { id: 'limits', name: 'Limits & Continuity', difficulty: 2, topics: ['Definition of a limit', 'One-sided limits', 'L\'Hôpital\'s Rule', 'Continuity & discontinuities'] },
      { id: 'derivatives', name: 'Differentiation', difficulty: 2, topics: ['Power rule', 'Product & quotient rule', 'Chain rule', 'Implicit differentiation', 'Higher-order derivatives'] },
      { id: 'integration', name: 'Integration', difficulty: 3, topics: ['Indefinite integrals', 'Definite integrals', 'Integration by parts', 'Trig substitution', 'Partial fractions'] },
      { id: 'series', name: 'Sequences & Series', difficulty: 4, topics: ['Convergence tests', 'Power series', 'Taylor & Maclaurin series', 'Radius of convergence'] },
      { id: 'multivar', name: 'Multivariable Calculus', difficulty: 4, topics: ['Partial derivatives', 'Gradient & directional derivatives', 'Double & triple integrals', 'Jacobians'] },
      { id: 'vector', name: 'Vector Calculus', difficulty: 5, topics: ['Line integrals', 'Surface integrals', 'Green\'s theorem', 'Stokes\' theorem', 'Divergence theorem'] },
      { id: 'ode', name: 'Differential Equations', difficulty: 4, topics: ['First-order ODEs', 'Linear ODEs', 'Separable equations', 'Exact equations'] },
    ],
  },
  {
    id: 'discrete',
    name: 'Discrete Mathematics',
    short: 'DIS',
    icon: GitBranch,
    color: '#fb923c',
    tagline: 'Logic, sets, and structures',
    chapters: [
      { id: 'logic', name: 'Propositional Logic', difficulty: 2, topics: ['Truth tables', 'Logical equivalences', 'Quantifiers', 'Rules of inference'] },
      { id: 'sets', name: 'Set Theory', difficulty: 1, topics: ['Set operations', 'Venn diagrams', 'Cardinality', 'Power sets'] },
      { id: 'relations', name: 'Relations & Functions', difficulty: 3, topics: ['Equivalence relations', 'Partial orders', 'Hasse diagrams', 'Function composition'] },
      { id: 'combinatorics', name: 'Combinatorics', difficulty: 3, topics: ['Permutations & combinations', 'Pigeonhole principle', 'Inclusion-exclusion', 'Recurrence relations'] },
      { id: 'graph', name: 'Graph Theory', difficulty: 3, topics: ['Graph terminology', 'Euler & Hamilton paths', 'Trees & spanning trees', 'Graph coloring'] },
      { id: 'boolean', name: 'Boolean Algebra', difficulty: 2, topics: ['Boolean expressions', 'De Morgan\'s laws', 'Karnaugh maps', 'Logic minimization'] },
    ],
  },
  {
    id: 'dsa',
    name: 'Data Structures in C',
    short: 'DSA',
    icon: Code,
    color: '#67e8f9',
    tagline: 'How programs remember things',
    chapters: [
      { id: 'arrays', name: 'Arrays & Strings', difficulty: 1, topics: ['1D & 2D arrays', 'String operations', 'Array algorithms', 'Memory layout'] },
      { id: 'linked', name: 'Linked Lists', difficulty: 2, topics: ['Singly linked list', 'Doubly linked list', 'Circular linked list', 'Operations'] },
      { id: 'stack', name: 'Stacks', difficulty: 2, topics: ['Array & linked implementation', 'Infix to postfix', 'Expression evaluation', 'Function calls'] },
      { id: 'queue', name: 'Queues', difficulty: 2, topics: ['Linear queue', 'Circular queue', 'Priority queue', 'Deque'] },
      { id: 'trees', name: 'Trees', difficulty: 3, topics: ['Binary trees', 'BST', 'Tree traversals', 'AVL trees', 'Heaps'] },
      { id: 'graphs', name: 'Graphs', difficulty: 4, topics: ['Adjacency matrix/list', 'BFS & DFS', 'Shortest paths', 'MST algorithms'] },
      { id: 'hashing', name: 'Hashing', difficulty: 3, topics: ['Hash functions', 'Collision resolution', 'Open addressing', 'Chaining'] },
      { id: 'sorting', name: 'Sorting & Searching', difficulty: 3, topics: ['Bubble, selection, insertion', 'Merge sort', 'Quick sort', 'Binary search'] },
    ],
  },
  {
    id: 'dld',
    name: 'Digital Logic Design',
    short: 'DLD',
    icon: Binary,
    color: '#f0abfc',
    tagline: 'The language of hardware',
    chapters: [
      { id: 'number', name: 'Number Systems', difficulty: 1, topics: ['Binary, octal, hex', 'Conversions', 'Signed numbers', '1\'s & 2\'s complement', 'Floating point'] },
      { id: 'gates', name: 'Logic Gates', difficulty: 1, topics: ['Basic gates (AND, OR, NOT)', 'Universal gates (NAND, NOR)', 'XOR & XNOR', 'Truth tables'] },
      { id: 'simplify', name: 'Boolean Simplification', difficulty: 2, topics: ['Boolean algebra laws', 'K-maps (2,3,4 variables)', 'Quine-McCluskey', 'Don\'t cares'] },
      { id: 'combinational', name: 'Combinational Circuits', difficulty: 3, topics: ['Adders & subtractors', 'Multiplexers', 'Decoders & encoders', 'Comparators'] },
      { id: 'flipflop', name: 'Flip-Flops & Latches', difficulty: 3, topics: ['SR, JK, D, T flip-flops', 'Edge vs level triggering', 'Master-slave', 'Excitation tables'] },
      { id: 'sequential', name: 'Sequential Circuits', difficulty: 4, topics: ['Counters (sync/async)', 'Shift registers', 'State machines', 'Mealy vs Moore'] },
    ],
  },
  {
    id: 'chemistry',
    name: 'Applied Chemistry',
    short: 'CHM',
    icon: FlaskConical,
    color: '#fbbf24',
    tagline: 'Chemistry for engineers',
    chapters: [
      { id: 'atomic', name: 'Atomic Structure & Bonding', difficulty: 2, topics: ['Quantum numbers', 'Electronic configuration', 'Chemical bonding', 'Hybridization'] },
      { id: 'thermo', name: 'Thermodynamics', difficulty: 3, topics: ['Laws of thermodynamics', 'Enthalpy & entropy', 'Gibbs free energy', 'Equilibrium'] },
      { id: 'electro', name: 'Electrochemistry', difficulty: 3, topics: ['Electrochemical cells', 'Nernst equation', 'Batteries & fuel cells', 'Electrolysis'] },
      { id: 'polymers', name: 'Polymers', difficulty: 2, topics: ['Classification', 'Polymerization', 'Plastics & elastomers', 'Conducting polymers'] },
      { id: 'corrosion', name: 'Corrosion & Protection', difficulty: 2, topics: ['Types of corrosion', 'Pourbaix diagrams', 'Galvanic protection', 'Coatings'] },
      { id: 'nano', name: 'Nanomaterials', difficulty: 3, topics: ['Synthesis methods', 'Properties at nanoscale', 'Carbon nanotubes', 'Applications'] },
      { id: 'spectro', name: 'Spectroscopy', difficulty: 4, topics: ['UV-Visible', 'IR spectroscopy', 'NMR basics', 'Mass spectrometry'] },
    ],
  },
  {
    id: 'ai',
    name: 'AI for All',
    short: 'AI ',
    icon: Atom,
    color: '#a78bfa',
    tagline: 'Intelligence, artificially',
    chapters: [
      { id: 'intro', name: 'What is AI?', difficulty: 1, topics: ['History of AI', 'Narrow vs General AI', 'AI vs ML vs DL', 'AI applications'] },
      { id: 'ml', name: 'Machine Learning Basics', difficulty: 2, topics: ['Supervised learning', 'Unsupervised learning', 'Reinforcement learning', 'Train/test split'] },
      { id: 'algorithms', name: 'Core ML Algorithms', difficulty: 3, topics: ['Linear & logistic regression', 'Decision trees', 'K-means', 'SVM'] },
      { id: 'neural', name: 'Neural Networks', difficulty: 4, topics: ['Perceptron', 'Backpropagation', 'Activation functions', 'CNNs & RNNs'] },
      { id: 'nlp', name: 'NLP', difficulty: 3, topics: ['Tokenization', 'Word embeddings', 'Transformers', 'Large Language Models'] },
      { id: 'cv', name: 'Computer Vision', difficulty: 3, topics: ['Image processing', 'Object detection', 'Image classification', 'Generative models'] },
      { id: 'ethics', name: 'AI Ethics', difficulty: 2, topics: ['Bias in AI', 'Privacy concerns', 'Explainability', 'AI safety'] },
    ],
  },
];

const MODES = [
  {
    id: 'beginner',
    name: 'Beginner',
    icon: Lightbulb,
    description: 'Simple, friendly explanations from scratch',
    instruction: 'Teach like you\'re explaining to someone who has never seen this before. Use everyday analogies, avoid jargon, and build intuition first. Keep it warm and encouraging.',
  },
  {
    id: 'deep',
    name: 'Deep Dive',
    icon: Layers,
    description: 'Rigorous, in-depth treatment',
    instruction: 'Go deep. Include precise definitions, derivations, mathematical rigor, and connections to other topics. The student wants mastery, not just survival.',
  },
  {
    id: 'exam',
    name: 'Exam Prep',
    icon: Target,
    description: 'High-yield content for tests',
    instruction: 'Focus on what shows up in exams: key formulas, common question patterns, classic mistakes, and 2-3 mark vs 5-mark answer structures. Be efficient.',
  },
  {
    id: 'revision',
    name: 'Quick Revision',
    icon: Zap,
    description: '5-minute crisp recap',
    instruction: 'Be extremely concise. Bullet points only. Just the key formulas, definitions, and one example. The student is revising the night before.',
  },
  {
    id: 'practice',
    name: 'Practice Mode',
    icon: ListChecks,
    description: 'Problems & worked solutions',
    instruction: 'Generate practice problems graded from easy to hard. Show fully worked solutions with reasoning at each step. End by asking the student to solve one themselves.',
  },
  {
    id: 'doubt',
    name: 'Doubt Solver',
    icon: HelpCircle,
    description: 'Patient step-by-step debugging',
    instruction: 'The student is stuck. Diagnose their misunderstanding gently. Ask clarifying questions if needed. Walk through the reasoning one careful step at a time.',
  },
];

const QUICK_ACTIONS = [
  { id: 'explain', label: 'Explain simply', icon: Lightbulb, prompt: 'Explain {topic} in the simplest possible way, like I\'m a beginner. Use a real-life analogy.' },
  { id: 'example', label: 'Show example', icon: BookMarked, prompt: 'Give me 2 solved examples of {topic}, with full step-by-step working.' },
  { id: 'quiz', label: 'Quiz me', icon: HelpCircle, prompt: 'Create a quick 5-question quiz on {topic} with multiple choice options. After I answer, give explanations.' },
  { id: 'formula', label: 'Key formulas', icon: Sigma, prompt: 'List the most important formulas for {topic}, with what each variable means and when to use it.' },
  { id: 'mistakes', label: 'Common mistakes', icon: X, prompt: 'What are the most common mistakes students make in {topic}? How do I avoid them?' },
  { id: 'summary', label: 'Revision notes', icon: FileText, prompt: 'Give me crisp revision notes for {topic} that I can review in 5 minutes before an exam.' },
];

/* ===================== STORAGE HELPERS ===================== */

const storage = {
  async get(key, fallback = null) {
    try {
      const res = await window.storage.get(key);
      return res ? JSON.parse(res.value) : fallback;
    } catch { return fallback; }
  },
  async set(key, value) {
    try { await window.storage.set(key, JSON.stringify(value)); return true; }
    catch { return false; }
  },
  async remove(key) {
    try { await window.storage.delete(key); } catch {}
  },
};

/* ===================== CLAUDE API ===================== */

async function askTutor({ messages, subject, mode, topic }) {
  const subjectName = subject?.name || 'engineering subjects';
  const modeData = MODES.find(m => m.id === mode) || MODES[0];
  const topicLine = topic ? `The student is currently studying: "${topic}".` : '';

  const systemPrompt = `You are an expert AI tutor on the "Second Brain" study platform for engineering students. You teach ${subjectName}.

${topicLine}

TEACHING MODE: ${modeData.name}
${modeData.instruction}

UNIVERSAL TEACHING PRINCIPLES:
- Start with intuition before formalism.
- Build concepts step-by-step. Never skip the "why".
- Use concrete examples. When possible, draw analogies to everyday life.
- Format your response in clean Markdown: use **bold** for key terms, headings (##) for sections, bullet lists for parallel ideas, and \`\`\`language code blocks for any code.
- For math, use plain text notation (x^2, sqrt(x), integral from a to b of f(x) dx, etc.) — do NOT use LaTeX dollar signs.
- After teaching a concept, naturally invite the student to go deeper, see an example, or try a problem. Don't be pushy.
- Keep responses focused and well-structured. Don't dump everything at once.
- Be warm but not cloying. Confident but not arrogant. Like a brilliant senior who actually enjoys teaching juniors.

Never break character. Never mention that you are Claude or any other model. You are simply the Second Brain tutor.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        system: systemPrompt,
        messages,
      }),
    });
    if (!response.ok) throw new Error(`API error ${response.status}`);
    const data = await response.json();
    const text = (data.content || [])
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('\n')
      .trim();
    return text || 'Sorry, I couldn\'t generate a response. Please try again.';
  } catch (err) {
    console.error(err);
    return `**Connection trouble.** I couldn't reach the tutor service just now. Please try again in a moment.\n\n*(Error: ${err.message})*`;
  }
}

/* ===================== MARKDOWN RENDERER ===================== */

function renderInline(text) {
  // Process inline markdown: **bold**, *italic*, `code`, [link](url)
  const parts = [];
  let lastIdx = 0;
  const regex = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)]+)\))/g;
  let match;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) parts.push(text.slice(lastIdx, match.index));
    if (match[1]) parts.push(<strong key={key++} className="font-semibold text-lime-100">{match[2]}</strong>);
    else if (match[3]) parts.push(<em key={key++} className="italic text-stone-200">{match[4]}</em>);
    else if (match[5]) parts.push(<code key={key++} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-white/10 border border-white/10 font-mono text-xs text-lime-300">{match[6]}</code>);
    else if (match[7]) parts.push(<a key={key++} href={match[9]} target="_blank" rel="noreferrer" className="underline text-lime-300 hover:text-lime-200">{match[8]}</a>);
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < text.length) parts.push(text.slice(lastIdx));
  return parts;
}

function Markdown({ source }) {
  const blocks = useMemo(() => {
    if (!source) return [];
    const lines = source.split('\n');
    const out = [];
    let i = 0;
    let listBuf = null;
    let listType = null;

    const flushList = () => {
      if (listBuf && listBuf.length) {
        out.push({ type: listType, items: listBuf });
        listBuf = null;
        listType = null;
      }
    };

    while (i < lines.length) {
      const line = lines[i];
      // Fenced code block
      if (/^```/.test(line)) {
        flushList();
        const lang = line.replace(/^```/, '').trim();
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        out.push({ type: 'code', lang, content: codeLines.join('\n') });
        i++;
        continue;
      }
      // Headings
      const h = line.match(/^(#{1,3})\s+(.*)$/);
      if (h) {
        flushList();
        out.push({ type: 'heading', level: h[1].length, content: h[2] });
        i++;
        continue;
      }
      // HR
      if (/^---+\s*$/.test(line)) {
        flushList();
        out.push({ type: 'hr' });
        i++;
        continue;
      }
      // Blockquote
      if (/^>\s+/.test(line)) {
        flushList();
        const quoteLines = [];
        while (i < lines.length && /^>\s+/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s+/, ''));
          i++;
        }
        out.push({ type: 'quote', content: quoteLines.join(' ') });
        continue;
      }
      // Unordered list
      const ul = line.match(/^[\s]*[-*]\s+(.*)$/);
      if (ul) {
        if (listType !== 'ul') { flushList(); listType = 'ul'; listBuf = []; }
        listBuf.push(ul[1]);
        i++;
        continue;
      }
      // Ordered list
      const ol = line.match(/^[\s]*\d+\.\s+(.*)$/);
      if (ol) {
        if (listType !== 'ol') { flushList(); listType = 'ol'; listBuf = []; }
        listBuf.push(ol[1]);
        i++;
        continue;
      }
      // Blank line
      if (/^\s*$/.test(line)) {
        flushList();
        i++;
        continue;
      }
      // Paragraph (collect subsequent non-special lines)
      flushList();
      const paraLines = [line];
      i++;
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,3}|```|>|\s*[-*]\s|\s*\d+\.\s|---)/.test(lines[i])) {
        paraLines.push(lines[i]);
        i++;
      }
      out.push({ type: 'p', content: paraLines.join(' ') });
    }
    flushList();
    return out;
  }, [source]);

  return (
    <div className="space-y-3 text-stone-200 leading-relaxed">
      {blocks.map((b, idx) => {
        if (b.type === 'heading') {
          const sizes = { 1: 'text-2xl mt-4 mb-1', 2: 'text-xl mt-3 mb-1', 3: 'text-lg mt-2 mb-1' };
          return (
            <h3 key={idx} className={`${sizes[b.level]} font-serif font-medium text-lime-50 tracking-tight`}>
              {renderInline(b.content)}
            </h3>
          );
        }
        if (b.type === 'p') {
          return <p key={idx} className="text-stone-200/90">{renderInline(b.content)}</p>;
        }
        if (b.type === 'ul') {
          return (
            <ul key={idx} className="space-y-1.5 pl-1">
              {b.items.map((it, k) => (
                <li key={k} className="flex gap-2.5 items-start">
                  <span className="mt-2 h-1 w-1 rounded-full bg-lime-400 shrink-0" />
                  <span className="text-stone-200/90">{renderInline(it)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (b.type === 'ol') {
          return (
            <ol key={idx} className="space-y-1.5 pl-1">
              {b.items.map((it, k) => (
                <li key={k} className="flex gap-2.5 items-start">
                  <span className="font-mono text-xs text-lime-400 mt-1 shrink-0 w-5">{(k + 1).toString().padStart(2, '0')}</span>
                  <span className="text-stone-200/90">{renderInline(it)}</span>
                </li>
              ))}
            </ol>
          );
        }
        if (b.type === 'code') {
          return (
            <div key={idx} className="my-2 rounded-xl border border-white/10 bg-black/40 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5">
                <span className="tx-10 uppercase tr-20 font-mono text-stone-400">{b.lang || 'code'}</span>
                <button
                  onClick={() => navigator.clipboard?.writeText(b.content)}
                  className="text-xs text-stone-400 hover:text-lime-300 flex items-center gap-1 transition-colors"
                >
                  <Copy size={12} /> copy
                </button>
              </div>
              <pre className="p-4 overflow-x-auto"><code className="font-mono text-sm text-stone-100 leading-relaxed whitespace-pre">{b.content}</code></pre>
            </div>
          );
        }
        if (b.type === 'quote') {
          return (
            <blockquote key={idx} className="border-l-2 border-lime-400/60 pl-4 italic text-stone-300/90">
              {renderInline(b.content)}
            </blockquote>
          );
        }
        if (b.type === 'hr') {
          return <hr key={idx} className="border-white/10 my-3" />;
        }
        return null;
      })}
    </div>
  );
}

/* ===================== ATOMIC UI ===================== */

function DifficultyDots({ level, color = '#d9f266' }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(n => (
        <span
          key={n}
          className="h-1 w-3 rounded-full transition-all"
          style={{
            background: n <= level ? color : 'rgba(255,255,255,0.1)',
          }}
        />
      ))}
    </div>
  );
}

function GlowDot({ color = '#d9f266' }) {
  return (
    <span className="relative inline-flex h-2 w-2 shrink-0">
      <span className="animate-ping absolute inset-0 rounded-full opacity-60" style={{ background: color }} />
      <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: color }} />
    </span>
  );
}

/* ===================== CHAT MESSAGE ===================== */

function ChatMessage({ message, subject, onCopy, onRetry, isLast, isLoading }) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    onCopy?.();
  };

  if (isUser) {
    return (
      <div className="flex justify-end animate-message-in">
        <div className="rounded-2xl rounded-tr-sm px-4 py-3 bg-white/10 border border-white/10 backdrop-blur" style={{ maxWidth: '78%' }}>
          <p className="text-stone-100 whitespace-pre-wrap leading-relaxed">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-3 animate-message-in group">
      <div className="shrink-0">
        <div
          className="h-9 w-9 rounded-xl border flex items-center justify-center relative overflow-hidden"
          style={{
            borderColor: `${subject?.color || '#d9f266'}40`,
            background: `radial-gradient(circle at 30% 30%, ${subject?.color || '#d9f266'}25, transparent 70%)`,
          }}
        >
          <Brain size={16} style={{ color: subject?.color || '#d9f266' }} />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1.5">
          <span className="font-serif text-sm text-stone-100">Tutor</span>
          <span className="tx-10 uppercase tr-18 font-mono" style={{ color: subject?.color || '#d9f266' }}>
            {subject?.short || 'AI'}
          </span>
        </div>
        {isLoading ? (
          <div className="flex items-center gap-2 py-2 text-stone-400">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="h-1.5 w-1.5 rounded-full bg-lime-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span className="text-xs italic">thinking it through…</span>
          </div>
        ) : (
          <>
            <Markdown source={message.content} />
            <div className="mt-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleCopy}
                className="text-xs text-stone-500 hover:text-lime-300 flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/5 transition-all"
              >
                {copied ? <><Check size={11} /> copied</> : <><Copy size={11} /> copy</>}
              </button>
              {isLast && (
                <button
                  onClick={onRetry}
                  className="text-xs text-stone-500 hover:text-lime-300 flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/5 transition-all"
                >
                  <RefreshCw size={11} /> regenerate
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ===================== WELCOME SCREEN ===================== */

function WelcomeScreen({ subject, onPrompt }) {
  if (!subject) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="relative mb-6">
          <div className="absolute inset-0 blur-3xl opacity-40 bg-lime-400 rounded-full" />
          <div className="relative h-20 w-20 rounded-2xl border border-lime-400/30 bg-black/40 backdrop-blur flex items-center justify-center">
            <Brain size={36} className="text-lime-300" />
          </div>
        </div>
        <h1 className="font-serif text-5xl md:text-6xl text-stone-100 mb-3 tracking-tight">
          Second <span className="italic text-lime-300">Brain</span>
        </h1>
        <p className="text-stone-400 max-w-md mb-8 text-base leading-relaxed">
          Your personal AI tutor for engineering subjects. Pick a subject from the sidebar to begin learning.
        </p>
        <div className="flex items-center gap-2 tx-11 font-mono uppercase tr-20 text-stone-500">
          <span className="h-px w-8 bg-stone-700" />
          select a subject
          <span className="h-px w-8 bg-stone-700" />
        </div>
      </div>
    );
  }

  const SubjIcon = subject.icon;
  const sampleQuestions = [
    `What's the most important chapter in ${subject.name}?`,
    `Give me a 5-minute overview of ${subject.name}`,
    `I have an exam tomorrow — what should I focus on?`,
    `What's the hardest concept in ${subject.name} and why?`,
  ];

  return (
    <div className="h-full flex flex-col items-center justify-center px-6 py-10 max-w-2xl mx-auto w-full">
      <div className="text-center mb-8">
        <div
          className="relative mx-auto h-16 w-16 rounded-2xl border flex items-center justify-center mb-5"
          style={{
            borderColor: `${subject.color}40`,
            background: `radial-gradient(circle at 30% 30%, ${subject.color}20, transparent 70%)`,
          }}
        >
          <div className="absolute inset-0 rounded-2xl blur-xl opacity-30" style={{ background: subject.color }} />
          <SubjIcon size={28} style={{ color: subject.color }} className="relative" />
        </div>
        <div className="tx-10 font-mono uppercase tr-25 mb-2" style={{ color: subject.color }}>
          {subject.short} · ready to learn
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-stone-100 tracking-tight mb-2">
          {subject.name}
        </h1>
        <p className="text-stone-400 italic font-serif">{subject.tagline}</p>
      </div>

      <div className="w-full">
        <div className="tx-10 font-mono uppercase tr-20 text-stone-500 mb-3 px-1">
          Try asking
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {sampleQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => onPrompt(q)}
              className="group text-left p-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/5 hover:border-white/20 transition-all"
            >
              <div className="flex items-start gap-2.5">
                <ArrowRight size={14} className="text-stone-500 mt-1 group-hover:text-lime-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                <span className="text-sm text-stone-300 group-hover:text-stone-100 leading-snug">{q}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ===================== SIDEBAR ===================== */

function Sidebar({ subjects, activeSubject, onSelectSubject, expandedSubject, onToggleExpand, onSelectTopic, currentTopic, streak, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}
      <aside
        className={`
          fixed lg:relative inset-y-0 left-0 z-50 lg:z-0
          w-sidebar shrink-0 flex flex-col
          border-r border-white/10 bg-black/40 backdrop-blur-xl
          transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header */}
        <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <div className="absolute inset-0 blur-md bg-lime-400 opacity-40 rounded-lg" />
              <div className="relative h-8 w-8 rounded-lg border border-lime-400/40 bg-black/60 flex items-center justify-center">
                <Brain size={16} className="text-lime-300" />
              </div>
            </div>
            <div>
              <div className="font-serif text-base text-stone-100 leading-none">Second Brain</div>
              <div className="tx-9 font-mono uppercase tr-20 text-stone-500 mt-1">study, smarter</div>
            </div>
          </div>
          <button
            className="lg:hidden text-stone-400 hover:text-stone-100"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        {/* Subjects list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 sidebar-scroll">
          <div className="px-2 mb-2 flex items-center justify-between">
            <span className="tx-10 font-mono uppercase tr-22 text-stone-500">Subjects</span>
            <span className="tx-10 font-mono text-stone-600">{subjects.length}</span>
          </div>
          <div className="space-y-1">
            {subjects.map(s => {
              const Icon = s.icon;
              const isActive = activeSubject?.id === s.id;
              const isExpanded = expandedSubject === s.id;
              return (
                <div key={s.id}>
                  <button
                    onClick={() => {
                      onSelectSubject(s);
                      onToggleExpand(s.id);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                      transition-all duration-200 group
                      ${isActive
                        ? 'bg-white/10 border border-white/10'
                        : 'hover:bg-white/5 border border-transparent'}
                    `}
                  >
                    <div
                      className="h-7 w-7 rounded-md flex items-center justify-center shrink-0 transition-all"
                      style={{
                        background: isActive ? `${s.color}20` : 'rgba(255,255,255,0.04)',
                        border: `1px solid ${isActive ? s.color + '40' : 'rgba(255,255,255,0.06)'}`,
                      }}
                    >
                      <Icon size={14} style={{ color: isActive ? s.color : '#a8a29e' }} />
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <div className={`text-sm font-medium truncate ${isActive ? 'text-stone-100' : 'text-stone-300 group-hover:text-stone-100'}`}>
                        {s.name}
                      </div>
                      <div className="tx-10 font-mono text-stone-500 truncate">{s.chapters.length} chapters</div>
                    </div>
                    <ChevronRight
                      size={14}
                      className={`text-stone-500 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                    />
                  </button>

                  {/* Chapters */}
                  {isExpanded && (
                    <div className="mt-1 ml-3 pl-3 border-l border-white/10 space-y-0.5 animate-fade-in">
                      {s.chapters.map(ch => {
                        const isCurrent = currentTopic === ch.name && activeSubject?.id === s.id;
                        return (
                          <button
                            key={ch.id}
                            onClick={() => {
                              onSelectSubject(s);
                              onSelectTopic(ch.name);
                            }}
                            className={`
                              w-full text-left px-3 py-1.5 rounded-md
                              transition-all group
                              ${isCurrent ? 'bg-white/5' : 'hover:bg-white/5'}
                            `}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className={`text-xs ${isCurrent ? 'text-stone-100' : 'text-stone-400 group-hover:text-stone-200'} truncate`}>
                                {ch.name}
                              </span>
                              <DifficultyDots level={ch.difficulty} color={s.color} />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer: streak */}
        <div className="px-3 py-3 border-t border-white/10">
          <div className="rounded-xl border border-orange-400/20 bg-orange-400/5 p-3 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-orange-400/10 border border-orange-400/20 flex items-center justify-center shrink-0">
              <Flame size={16} className="text-orange-300" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-stone-100 font-medium leading-tight">
                {streak} day{streak === 1 ? '' : 's'} streak
              </div>
              <div className="tx-10 font-mono text-stone-500 mt-0.5">keep showing up</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

/* ===================== CHAT HEADER ===================== */

function ChatHeader({ subject, mode, currentTopic, onChangeMode, onClearTopic, onOpenSidebar, onClearChat, hasMessages }) {
  const [modeOpen, setModeOpen] = useState(false);
  const currentMode = MODES.find(m => m.id === mode) || MODES[0];
  const ModeIcon = currentMode.icon;

  return (
    <div className="border-b border-white/10 bg-black/30 backdrop-blur-xl px-4 lg:px-6 py-3 flex items-center gap-3 shrink-0">
      <button
        className="lg:hidden text-stone-400 hover:text-stone-100 p-1"
        onClick={onOpenSidebar}
      >
        <Menu size={20} />
      </button>

      <div className="flex-1 min-w-0 flex items-center gap-3">
        {subject ? (
          <>
            <div
              className="h-9 w-9 rounded-lg border flex items-center justify-center shrink-0"
              style={{
                borderColor: `${subject.color}30`,
                background: `${subject.color}10`,
              }}
            >
              <subject.icon size={16} style={{ color: subject.color }} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-serif text-base lg:text-lg text-stone-100 truncate">{subject.name}</h2>
                {currentTopic && (
                  <>
                    <ChevronRight size={12} className="text-stone-600 shrink-0" />
                    <button
                      onClick={onClearTopic}
                      className="text-xs font-mono uppercase tracking-wider text-stone-400 hover:text-stone-200 flex items-center gap-1.5 group"
                      title="Clear current topic"
                    >
                      <span className="truncate max-w-prompt">{currentTopic}</span>
                      <X size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </>
                )}
              </div>
              <div className="tx-10 font-mono uppercase tr-18 text-stone-500 flex items-center gap-1.5">
                <GlowDot color={subject.color} />
                {subject.tagline}
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Brain size={18} className="text-lime-300" />
            <h2 className="font-serif text-base text-stone-100">Second Brain</h2>
          </div>
        )}
      </div>

      {/* Mode selector */}
      <div className="relative">
        <button
          onClick={() => setModeOpen(o => !o)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
        >
          <ModeIcon size={13} className="text-lime-300" />
          <span className="text-xs text-stone-200 hidden sm:inline">{currentMode.name}</span>
          <ChevronDown size={12} className={`text-stone-500 transition-transform ${modeOpen ? 'rotate-180' : ''}`} />
        </button>
        {modeOpen && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setModeOpen(false)} />
            <div className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-white/10 bg-stone-950/95 backdrop-blur-xl shadow-2xl z-40 p-1.5 animate-fade-in">
              <div className="px-3 py-2 tx-10 font-mono uppercase tr-20 text-stone-500 border-b border-white/10 mb-1">
                Teaching Mode
              </div>
              {MODES.map(m => {
                const MIcon = m.icon;
                const isActive = m.id === mode;
                return (
                  <button
                    key={m.id}
                    onClick={() => { onChangeMode(m.id); setModeOpen(false); }}
                    className={`
                      w-full flex items-start gap-3 px-3 py-2.5 rounded-lg text-left
                      transition-all
                      ${isActive ? 'bg-lime-400/10' : 'hover:bg-white/5'}
                    `}
                  >
                    <div className={`h-7 w-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${isActive ? 'bg-lime-400/20 border border-lime-400/30' : 'bg-white/5 border border-white/10'}`}>
                      <MIcon size={13} className={isActive ? 'text-lime-300' : 'text-stone-400'} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium ${isActive ? 'text-lime-100' : 'text-stone-200'}`}>{m.name}</div>
                      <div className="tx-11 text-stone-500 mt-0.5 leading-tight">{m.description}</div>
                    </div>
                    {isActive && <Check size={14} className="text-lime-300 shrink-0 mt-1" />}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {hasMessages && (
        <button
          onClick={onClearChat}
          className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-red-500/10 hover:border-red-500/30 text-stone-400 hover:text-red-300 transition-all"
          title="Clear conversation"
        >
          <Trash2 size={13} />
        </button>
      )}
    </div>
  );
}

/* ===================== QUICK ACTIONS BAR ===================== */

function QuickActionsBar({ subject, currentTopic, onAction }) {
  if (!subject) return null;
  const topicForAction = currentTopic || `the most important concept in ${subject.name}`;
  return (
    <div className="px-4 lg:px-6 py-2 border-t border-white/5 overflow-x-auto sidebar-scroll">
      <div className="flex gap-2 min-w-max">
        {QUICK_ACTIONS.map(a => {
          const Icon = a.icon;
          return (
            <button
              key={a.id}
              onClick={() => onAction(a.prompt.replace('{topic}', topicForAction))}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-lime-400/30 text-stone-300 hover:text-lime-100 text-xs whitespace-nowrap transition-all group"
            >
              <Icon size={11} className="text-stone-500 group-hover:text-lime-300 transition-colors" />
              {a.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ===================== CHAT INPUT ===================== */

function ChatInput({ onSend, isLoading, subject, currentTopic }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 180) + 'px';
    }
  }, [value]);

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setValue('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const placeholder = subject
    ? currentTopic
      ? `Ask about ${currentTopic}…`
      : `Ask anything about ${subject.name}…`
    : 'Pick a subject from the sidebar to begin…';

  return (
    <div className="px-4 lg:px-6 py-4 border-t border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="relative max-w-4xl mx-auto">
        <div className="relative rounded-2xl border border-white/10 bg-white/5 focus-within:border-lime-400/40 focus-within:bg-white/5 transition-all overflow-hidden">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={handleKey}
            placeholder={placeholder}
            disabled={!subject || isLoading}
            rows={1}
            className="w-full bg-transparent px-4 py-3.5 pr-14 text-stone-100 placeholder:text-stone-500 resize-none focus:outline-none leading-relaxed tx-15"
            style={{ minHeight: '52px', maxHeight: '180px' }}
          />
          <button
            onClick={handleSend}
            disabled={!value.trim() || isLoading || !subject}
            className={`
              absolute right-2 bottom-2 h-9 w-9 rounded-xl flex items-center justify-center
              transition-all
              ${value.trim() && !isLoading && subject
                ? 'bg-lime-400 text-stone-950 hover:bg-lime-300 shadow-lg shadow-lime-400/20'
                : 'bg-white/5 text-stone-600 cursor-not-allowed'}
            `}
          >
            {isLoading ? <Loader2 size={15} className="animate-spin" /> : <ArrowRight size={15} />}
          </button>
        </div>
        <div className="flex items-center justify-between mt-2 px-1">
          <p className="tx-10 font-mono text-stone-600 uppercase tracking-wider">
            Enter to send · Shift+Enter for newline
          </p>
          <p className="tx-10 font-mono text-stone-600 hidden sm:block">
            AI tutor · sometimes makes mistakes
          </p>
        </div>
      </div>
    </div>
  );
}

/* ===================== MAIN APP ===================== */

export default function SecondBrainApp() {
  const [activeSubjectId, setActiveSubjectId] = useState(null);
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [currentTopic, setCurrentTopic] = useState(null);
  const [mode, setMode] = useState('beginner');
  const [chatsBySubject, setChatsBySubject] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [streak, setStreak] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  const scrollRef = useRef(null);

  const activeSubject = useMemo(
    () => SUBJECTS.find(s => s.id === activeSubjectId) || null,
    [activeSubjectId]
  );
  const messages = chatsBySubject[activeSubjectId] || [];

  // Hydrate from storage on mount
  useEffect(() => {
    (async () => {
      try {
        const prefs = await storage.get('preferences', {});
        if (prefs?.mode) setMode(prefs.mode);
        if (prefs?.activeSubjectId) {
          setActiveSubjectId(prefs.activeSubjectId);
          setExpandedSubject(prefs.activeSubjectId);
        }
        // Load all chats
        const chats = {};
        for (const s of SUBJECTS) {
          const m = await storage.get(`chats:${s.id}`, []);
          if (m && m.length) chats[s.id] = m;
        }
        setChatsBySubject(chats);
        // Streak
        const st = await storage.get('streak', { count: 1, last: null });
        const today = new Date().toDateString();
        if (st.last !== today) {
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          const next = st.last === yesterday ? (st.count || 1) + 1 : 1;
          setStreak(next);
          await storage.set('streak', { count: next, last: today });
        } else {
          setStreak(st.count || 1);
        }
      } catch (e) {
        console.error('hydration error', e);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  // Persist preferences when they change
  useEffect(() => {
    if (!hydrated) return;
    storage.set('preferences', { mode, activeSubjectId });
  }, [mode, activeSubjectId, hydrated]);

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const setMessagesForActive = useCallback((msgs) => {
    if (!activeSubjectId) return;
    setChatsBySubject(prev => ({ ...prev, [activeSubjectId]: msgs }));
    storage.set(`chats:${activeSubjectId}`, msgs);
  }, [activeSubjectId]);

  const handleSend = useCallback(async (text) => {
    if (!activeSubject || !text.trim() || isLoading) return;
    const newUserMsg = { role: 'user', content: text };
    const updated = [...messages, newUserMsg];
    setMessagesForActive(updated);
    setIsLoading(true);
    try {
      const apiMessages = updated.map(m => ({ role: m.role, content: m.content }));
      const reply = await askTutor({
        messages: apiMessages,
        subject: activeSubject,
        mode,
        topic: currentTopic,
      });
      setMessagesForActive([...updated, { role: 'assistant', content: reply }]);
    } finally {
      setIsLoading(false);
    }
  }, [activeSubject, messages, mode, currentTopic, isLoading, setMessagesForActive]);

  const handleRetry = useCallback(async () => {
    if (!activeSubject || messages.length < 2 || isLoading) return;
    // Remove last assistant message, retry with last user message
    const trimmed = messages.slice(0, -1);
    setMessagesForActive(trimmed);
    setIsLoading(true);
    try {
      const apiMessages = trimmed.map(m => ({ role: m.role, content: m.content }));
      const reply = await askTutor({
        messages: apiMessages,
        subject: activeSubject,
        mode,
        topic: currentTopic,
      });
      setMessagesForActive([...trimmed, { role: 'assistant', content: reply }]);
    } finally {
      setIsLoading(false);
    }
  }, [activeSubject, messages, mode, currentTopic, isLoading, setMessagesForActive]);

  const handleSelectSubject = useCallback((subject) => {
    setActiveSubjectId(subject.id);
    setCurrentTopic(null);
    setSidebarOpen(false);
  }, []);

  const handleToggleExpand = useCallback((id) => {
    setExpandedSubject(prev => prev === id ? null : id);
  }, []);

  const handleSelectTopic = useCallback((topic) => {
    setCurrentTopic(topic);
    setSidebarOpen(false);
  }, []);

  const handleClearChat = useCallback(() => {
    if (!activeSubjectId) return;
    if (confirm('Clear this conversation? This cannot be undone.')) {
      setMessagesForActive([]);
    }
  }, [activeSubjectId, setMessagesForActive]);

  return (
    <div className="h-screen w-full flex bg-stone-950 text-stone-100 overflow-hidden font-sans relative">
      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Geist:wght@300..700&family=JetBrains+Mono:wght@400;500&display=swap');
        .tx-9 { font-size: 9px; line-height: 12px; }
        .tx-10 { font-size: 10px; line-height: 14px; }
        .tx-11 { font-size: 11px; line-height: 15px; }
        .tx-13 { font-size: 13px; line-height: 18px; }
        .tx-15 { font-size: 15px; line-height: 1.6; }
        .tr-18 { letter-spacing: 0.18em; }
        .tr-20 { letter-spacing: 0.20em; }
        .tr-22 { letter-spacing: 0.22em; }
        .tr-25 { letter-spacing: 0.25em; }
        .max-w-prompt { max-width: 200px; }
        .w-sidebar { width: 280px; }
        .min-h-input { min-height: 52px; }
        .max-h-input { max-height: 180px; }
        
        .font-sans { font-family: 'Geist', system-ui, -apple-system, sans-serif; }
        .font-serif { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
        .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }

        @keyframes message-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-message-in { animation: message-in 0.35s ease-out; }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.2s ease-out; }

        @keyframes glow-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        .animate-glow-pulse { animation: glow-pulse 3s ease-in-out infinite; }

        .sidebar-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .sidebar-scroll::-webkit-scrollbar-track { background: transparent; }
        .sidebar-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 999px; }
        .sidebar-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.15); }

        .group:hover .group-hover\:opacity-100 { opacity: 1 !important; }
      `}</style>

      {/* Ambient background */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-stone-950" />
        <div
          className="absolute top-0 left-1/4 rounded-full animate-glow-pulse"
          style={{ height: '500px', width: '500px', filter: 'blur(120px)', opacity: 0.08, background: 'radial-gradient(circle, #d9f266 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 rounded-full animate-glow-pulse"
          style={{ height: '400px', width: '400px', filter: 'blur(120px)', opacity: 0.06, background: 'radial-gradient(circle, #fb923c 0%, transparent 70%)', animationDelay: '1.5s' }}
        />
        <div
          className="absolute inset-0"
          style={{
            opacity: 0.015,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <Sidebar
        subjects={SUBJECTS}
        activeSubject={activeSubject}
        onSelectSubject={handleSelectSubject}
        expandedSubject={expandedSubject}
        onToggleExpand={handleToggleExpand}
        onSelectTopic={handleSelectTopic}
        currentTopic={currentTopic}
        streak={streak}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0 relative">
        <ChatHeader
          subject={activeSubject}
          mode={mode}
          currentTopic={currentTopic}
          onChangeMode={setMode}
          onClearTopic={() => setCurrentTopic(null)}
          onOpenSidebar={() => setSidebarOpen(true)}
          onClearChat={handleClearChat}
          hasMessages={messages.length > 0}
        />

        <div ref={scrollRef} className="flex-1 overflow-y-auto sidebar-scroll">
          {messages.length === 0 ? (
            <WelcomeScreen subject={activeSubject} onPrompt={handleSend} />
          ) : (
            <div className="max-w-4xl mx-auto px-4 lg:px-6 py-6 space-y-6">
              {messages.map((m, i) => (
                <ChatMessage
                  key={i}
                  message={m}
                  subject={activeSubject}
                  isLast={i === messages.length - 1 && m.role === 'assistant'}
                  onRetry={handleRetry}
                />
              ))}
              {isLoading && (
                <ChatMessage
                  message={{ role: 'assistant', content: '' }}
                  subject={activeSubject}
                  isLoading
                />
              )}
            </div>
          )}
        </div>

        <QuickActionsBar
          subject={activeSubject}
          currentTopic={currentTopic}
          onAction={handleSend}
        />

        <ChatInput
          onSend={handleSend}
          isLoading={isLoading}
          subject={activeSubject}
          currentTopic={currentTopic}
        />
      </main>
    </div>
  );
}

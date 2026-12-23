/**
 * Domain filters for the portfolio. Each project lists every domain it really
 * belongs to (checked against its description and stack); a filter is only
 * shown when at least one project uses it.
 */
export type ProjectFilterCategory = 'rag' | 'cv' | 'industrial' | 'financial' | 'ml';

export type ProjectFilter = 'all' | ProjectFilterCategory;

export type ProjectFact = { label: string; value: string };

export type Project = {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string | null;
  category: string;
  filterCategories: ProjectFilterCategory[];
  tags: string[];
  featured: boolean;
  image: string | null;
  liveDemo: string | null;
  /** When true, liveDemo is an in-app route (Link) instead of an external URL */
  liveDemoInternal?: boolean;
  /** i18n key under projects.* for the primary link label */
  liveDemoLabelKey?: 'liveDemo' | 'viewExercise';
  github: string | null;
  /** Full technology list shown in the detail modal (cards show `tags`) */
  stack: string[];
  /** Feature bullets shown in the detail modal */
  highlights: string[];
  /** Short label/value pairs shown in the detail modal sidebar */
  facts: ProjectFact[];
};

export const PROJECT_FILTERS: { value: ProjectFilter; labelKey: ProjectFilter }[] = [
  { value: 'all', labelKey: 'all' },
  { value: 'rag', labelKey: 'rag' },
  { value: 'cv', labelKey: 'cv' },
  { value: 'industrial', labelKey: 'industrial' },
  { value: 'financial', labelKey: 'financial' },
  { value: 'ml', labelKey: 'ml' },
];

/** Portfolio projects — live demos linked from cards */
export const projects: Project[] = [
  {
    id: 'doqyn',
    number: '01',
    title: 'DOQYN Document Intelligence Platform',
    shortDescription:
      'Companies upload contracts and documents; the AI files, classifies, signs and finds them in seconds.',
    fullDescription:
      'DOQYN started from a simple frustration: companies drown in documents nobody can find when they matter. The platform takes whatever lands in it, PDFs, Office files, scans, even video, and runs an OCR cascade with a vision fallback before an LLM classifies the document, extracts its metadata and flags deadlines and duplicates. From there it behaves like a complete product rather than a demo: batch uploads through a background queue, review and approval flows, a legally compliant e-signature with audit trail, QR codes for public or restricted access and notifications by e-mail and WhatsApp. It is multi-tenant with usage-based billing and a trilingual interface, built solo on React and TypeScript over a Node.js API, MongoDB Atlas, Redis workers and S3 storage, and it runs in production behind nginx and Cloudflare with encrypted daily backups.',
    category: 'AI SaaS / Document Intelligence',
    filterCategories: ['rag'],
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'LLM / OCR', 'Docker'],
    featured: true,
    image: '/assets/projects/doqyn.webp',
    liveDemo: 'https://app.doqyn.com/',
    github: null,
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB Atlas', 'Redis / BullMQ', 'S3 storage', 'Docker', 'nginx', 'Cloudflare', 'LLM / OCR'],
    highlights: [
      'AI classification and metadata extraction on upload for PDF, Office, images and video, with an OCR cascade and vision fallback.',
      'Natural-language questions over each document answered with evidence, plus deadline and duplicate detection.',
      'Legally compliant electronic signature with audit trail, fill templates and configurable document workflows (esteiras).',
      'QR codes for public or restricted access, retention policies and notifications by e-mail and WhatsApp.',
      'Multi-tenant SaaS with usage-based billing, a trilingual interface, an ops panel and daily encrypted backups.',
    ],
    facts: [
      { label: 'Role', value: 'Solo founder, full-stack' },
      { label: 'Status', value: 'In production' },
      { label: 'Queue', value: 'Redis / BullMQ workers' },
      { label: 'Infra', value: 'Docker, nginx, Cloudflare' },
    ],
  },
  {
    id: 'chamber-ledger',
    number: '02',
    title: 'Chamber Ledger Public Spending Intelligence',
    shortDescription:
      "Where Brazil's federal deputies spend public money, told through 5.3 million expenses, a forecast and an AI you can question.",
    fullDescription:
      "Brazil's Chamber of Deputies publishes every expense its members charge to the public purse, but as raw yearly files that few people will ever open. Chamber Ledger turns all 5.3 million of them, from 2009 to today, into a dashboard anyone can read: who spends, on what, how it changes before an election and how one presidential term compares with another in today's money. A forecast looks three months ahead and shows its likely range next to the invoices that have already arrived. Readers can also just ask. The AI never writes SQL; it fills in a checked query form, and an answer is thrown away if it contains an amount that is not in the data. Twelve suggested questions work even when the AI is unavailable. The project covers the whole path: a Python and Polars pipeline with tests, Postgres on Neon, forecasting models compared on eight years of history, and a bilingual Next.js interface with its own brand and charts.",
    category: 'Data Science / Public Data AI',
    filterCategories: ['ml', 'financial'],
    tags: ['Next.js', 'Python', 'PostgreSQL', 'Groq', 'scikit-learn'],
    featured: true,
    image: '/assets/projects/chamber-ledger.webp',
    liveDemo: 'https://chamber-ledger.vercel.app/',
    github: 'https://github.com/sidnei-almeida/chamber-ledger',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind', 'D3', 'AI SDK', 'Groq', 'Neon Postgres', 'Python', 'Polars', 'scikit-learn'],
    highlights: [
      'Pipeline cleans 5.3 million expenses, fixes inverted signs in the source and removes personal ids from supplier names.',
      'Next-month forecast misses by 7% on average, against 13% for repeating the last month, tested on eight years.',
      'AI agent answers in Portuguese or English through checked queries, and every amount is verified against the data.',
      'Presidential terms compared month by month, adjusted for inflation and over the same number of months.',
      'Custom animated charts, a state map, deputy profiles and a guided data story, each with a table view.',
    ],
    facts: [
      { label: 'Data', value: '5.3 million expenses since 2009' },
      { label: 'Forecast', value: '7% error one month ahead' },
      { label: 'LLM', value: 'GPT-OSS 120B via Groq' },
      { label: 'Database', value: 'Postgres on Neon' },
    ],
  },
  {
    id: 'docmind',
    number: '03',
    title: 'DocMind RAG Document QA Assistant',
    shortDescription:
      'Upload PDFs and ask questions in plain language. Every answer points to the exact page it came from.',
    fullDescription:
      'DocMind is a document assistant that only answers from what you gave it. Each group of PDFs becomes an isolated workspace with its own FAISS index, so evidence from one project never leaks into another. Questions go through MMR retrieval over MiniLM embeddings and are answered by Llama 3.3 70B via Groq, with citation chips that point to the exact page. A side panel exposes what is usually hidden: retrieval latency, a confidence bar, the stack configuration and the chunks that backed the last answer. The React front end talks to a FastAPI service on Hugging Face Spaces and waits on a splash screen until the Space is warm.',
    category: 'AI / RAG',
    filterCategories: ['rag'],
    tags: ['React', 'FastAPI', 'FAISS', 'LangChain', 'Groq'],
    featured: true,
    image: '/assets/projects/docmind_image.webp',
    liveDemo: 'https://rag-document-qa-assistant.vercel.app/',
    github: 'https://github.com/sidnei-almeida/rag-document-qa-assistant',
    stack: ['React 19', 'Vite', 'TypeScript', 'FastAPI', 'FAISS', 'LangChain', 'Groq', 'Hugging Face Spaces'],
    highlights: [
      'Isolated workspaces: each PDF group owns its FAISS index, with processing, ready and error states in the sidebar.',
      'Grounded Q&A with page-level citation chips linked to the retrieved chunks.',
      'MMR retrieval (k = 6) over all-MiniLM-L6-v2 embeddings, answered by Llama 3.3 70B via Groq.',
      'Workspace Intelligence panel with live latency, confidence bar, retrieval stack and evidence from the last turn.',
      'Boot splash that polls the Hugging Face Space health endpoint until the backend is warm.',
    ],
    facts: [
      { label: 'Vector store', value: 'FAISS, one index per workspace' },
      { label: 'Embeddings', value: 'all-MiniLM-L6-v2' },
      { label: 'LLM', value: 'Llama 3.3 70B via Groq' },
      { label: 'Backend', value: 'FastAPI on Hugging Face Spaces' },
    ],
  },
  {
    id: 'industrial-anomaly',
    number: '04',
    title: 'Real-Time Industrial Anomaly Monitor',
    shortDescription:
      'Watches live factory sensor data and flags the wafers likely to fail before they leave the line.',
    fullDescription:
      'This dashboard replays the SECOM semiconductor dataset as if it were a live sensor feed from a fab. Every tick, one of 1,567 wafer samples with 590 sensor readings goes through a dense autoencoder; its reconstruction error becomes a 0 to 100 risk score, and anything above 60 raises an alert with a recommended action. The operator can start, pause, speed up or inject a real failing sample, and an event log keeps the audit trail with severity and scoring source. It is built on Next.js and Recharts with the Keras model served from a FastAPI endpoint, and a boot screen holds the UI until that endpoint is healthy, so a cold start never shows a broken dashboard.',
    category: 'Industrial ML',
    filterCategories: ['industrial', 'ml'],
    tags: ['Next.js', 'FastAPI', 'Keras', 'TensorFlow'],
    featured: false,
    image: '/assets/projects/real-time-industrialk-anomaly.webp',
    liveDemo: 'https://industrial-iot-anomaly-monitor.vercel.app/',
    github: 'https://github.com/sidnei-almeida/industrial-iot-anomaly-monitor',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind', 'Recharts', 'FastAPI', 'Keras', 'TensorFlow', 'PapaParse'],
    highlights: [
      'Replays 1,567 SECOM wafer samples as a simulated IoT stream with start, pause, reset and inject-anomaly controls.',
      'Autoencoder scores each packet by reconstruction error over 558 inputs, mapped to a 0 to 100 risk scale with the alert line at 60.',
      'Inject Anomaly pulls a real failing row from the dataset instead of fabricating synthetic faults.',
      'Event log and alert history with severity, scoring source (API or local) and recommended actions.',
      'Boot screen gates the dashboard on the inference health endpoint, so cold starts never show a broken UI.',
    ],
    facts: [
      { label: 'Dataset', value: 'SECOM, 1,567 rows x 590 sensors' },
      { label: 'Model', value: 'Dense autoencoder, 558 features' },
      { label: 'Threshold', value: '0.45 reconstruction error' },
      { label: 'Charts', value: 'Recharts, dark and light themes' },
    ],
  },
  {
    id: 'weapon-threat-detection',
    number: '05',
    title: 'Weapon Threat Detection Console',
    shortDescription:
      'Spots guns and knives in CCTV footage in real time, in the browser, and raises graded threat alerts.',
    fullDescription:
      'A tactical console for watching camera feeds and catching weapons as they appear. A YOLOv8 model trained on guns, knives and masked persons runs entirely in the browser through ONNX Runtime inside a Web Worker, which took the interface from 2 to a steady 60 frames per second with no long tasks on the main thread. Detections feed a threat engine that weighs class, confidence, persistence across frames and context, then grades the scene from low to critical. Six demo CCTV feeds, an incident queue with review and false-alarm actions, and confidence-trend analytics complete the picture. The static front end and a light Node API deploy together on Vercel.',
    category: 'Computer Vision / Security AI',
    filterCategories: ['cv'],
    tags: ['YOLOv8', 'ONNX Runtime', 'Web Workers', 'Node.js'],
    featured: false,
    image: '/assets/projects/weapons.webp',
    liveDemo: 'https://weapon-threat-detection-console.vercel.app/',
    github: 'https://github.com/sidnei-almeida/weapon-threat-detection-console',
    stack: ['YOLOv8', 'ONNX Runtime Web', 'Web Workers', 'Node.js', 'Express', 'Socket.IO', 'Sharp', 'Vercel'],
    highlights: [
      'Live monitor over six demo CCTV feeds with YOLO bounding boxes for gun, knife and person_with_mask.',
      'Inference runs in the browser with onnxruntime-web inside a Web Worker: the UI went from 2 to 60 FPS with zero long tasks.',
      'Threat scoring with per-class weights and persistence across frames, graded as critical, high, medium or low.',
      'Incident queue, confidence-trend analytics and a THREAT EVENT panel for review and false-alarm marking.',
      'Backpressure keeps at most one frame in flight, with per-track smoothing of detections.',
    ],
    facts: [
      { label: 'Classes', value: 'gun, knife, person_with_mask' },
      { label: 'Inference', value: 'ONNX in a Web Worker' },
      { label: 'UI frame rate', value: '60 FPS, up from 2' },
      { label: 'Deploy', value: 'Vercel serverless + static CDN' },
    ],
  },
  {
    id: 'pm-monitor',
    number: '06',
    title: 'PM Monitor · Real-Time Predictive Maintenance',
    shortDescription:
      'Predicts machine failure from live telemetry so maintenance happens before the breakdown, not after.',
    fullDescription:
      'PM Monitor turns the AI4I 2020 predictive-maintenance dataset into a control room. Ten thousand machine readings stream in as telemetry, a rolling window of 50 steps by 7 features feeds an LSTM, and the model\'s failure probability is drawn against a 50% maintenance threshold with an elevated-risk band from 40%. Risk drivers such as tool wear, torque and temperature gap explain the score, and a maintenance card turns it into a decision. The alerts page is a proper audit trail, filterable by prediction band, ground truth and the five AI4I failure modes, while an analytics page documents the class imbalance, the sensor distributions and the LSTM cell itself. Inference runs in process on Vercel, so the browser never ships model weights.',
    category: 'Predictive ML',
    filterCategories: ['industrial', 'ml'],
    tags: ['React', 'FastAPI', 'LSTM', 'TensorFlow'],
    featured: false,
    image: '/assets/projects/pm-monitor.webp',
    liveDemo: 'https://lstm-predictive-maintenance-dashboa.vercel.app/',
    github: 'https://github.com/sidnei-almeida/lstm-predictive-maintenance-dashboard',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Recharts', 'FastAPI', 'TensorFlow', 'LSTM', 'NumPy'],
    highlights: [
      'Replays 10,000 AI4I 2020 rows as machine telemetry and keeps a rolling 50 x 7 window for the LSTM.',
      'Failure probability trend with a 50% maintenance threshold and a 40% elevated-risk band.',
      'Risk drivers (tool wear, torque, temperature gap) and a maintenance decision card with a recommended action.',
      'Alerts and audit trail filterable by prediction band, ground truth and failure mode (TWF, HDF, PWF, OSF, RNF).',
      'Analytics page with class imbalance, sensor distributions and an LSTM cell schematic.',
    ],
    facts: [
      { label: 'Dataset', value: 'AI4I 2020, 10,000 rows, 3.39% failures' },
      { label: 'Model', value: 'LSTM, 50 timesteps x 7 features' },
      { label: 'Threshold', value: '50% failure probability' },
      { label: 'Inference', value: 'In-process TypeScript on Vercel' },
    ],
  },
  {
    id: 'visual-anomaly',
    number: '07',
    title: 'Visual Anomaly Comparison Lab',
    shortDescription:
      'Compares a product photo with a defect-free reconstruction and highlights the flaw on a heatmap.',
    fullDescription:
      'An inspection bench for the MVTec bottle set, built around the question quality engineers actually ask: where exactly is the defect? A denoising convolutional autoencoder, about 1.38 million parameters trained in PyTorch, reconstructs each image; the difference between input and reconstruction becomes a category-normalized heatmap, a binary mask and up to two corner-bracket reticles over the suspicious regions. The four views sit side by side, a gauge compares the score with the 3.911 validation threshold and a timeline keeps the session history. The model was exported to ONNX and runs in the browser, and the preprocessing was ported operator by operator, from Pillow\'s bicubic resize to OpenCV\'s Gaussian blur and Otsu threshold, so results match the original Python service to the pixel.',
    category: 'Computer Vision',
    filterCategories: ['cv', 'industrial'],
    tags: ['React', 'PyTorch', 'FastAPI', 'OpenCV'],
    featured: false,
    image: '/assets/projects/visual_anomaly.webp',
    liveDemo: 'https://visual-anomaly-comparison-lab.vercel.app/',
    github: 'https://github.com/sidnei-almeida/visual-anomaly-comparison-lab',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PyTorch', 'ONNX Runtime Web', 'OpenCV', 'Zustand', 'Recharts'],
    highlights: [
      '2 x 2 comparison grid: original, reconstruction, category-normalized error heatmap and binary mask.',
      'Denoising convolutional autoencoder (about 1.38M parameters) exported to ONNX and run in the browser with onnxruntime-web.',
      'Corner-bracket reticles localize up to two suspicious regions from connected components on the z-map.',
      'Status gauge shows score over threshold (3.911, validation p95) with OK or ANOMALY verdicts and a run timeline.',
      'Pixel-level parity with the Python service: ported Pillow bicubic resize, OpenCV Gaussian blur and Otsu thresholding.',
    ],
    facts: [
      { label: 'Dataset', value: 'MVTec AD bottle, 44 curated samples' },
      { label: 'Model', value: 'Denoising ConvAE, 256 x 256 input' },
      { label: 'Threshold', value: '3.911 top-1% z-score' },
      { label: 'Latency', value: 'About 40 to 180 ms in-browser' },
    ],
  },
  {
    id: 'platepulse',
    number: '08',
    title: 'PlatePulse Vehicle Intelligence',
    shortDescription:
      'Reads Brazilian license plates from a photo or webcam: finds the plate, reads the text, logs it.',
    fullDescription:
      'PlatePulse reads Brazilian Mercosul plates in two stages. A YOLOv8 detector finds the plate in the full vehicle image, the front end crops that region and sends it to a dedicated ALPR/OCR service, and the result comes back with text, confidence and per-stage latency. The workspace offers a rail of more than 80 sample plates, drag-and-drop upload and a webcam mode with a live reticle, while separate pages cover training metrics, session analytics and the API contract. A health-gated boot and status chips keep the user informed about the Render backend, reached through a Vercel proxy.',
    category: 'Computer Vision',
    filterCategories: ['cv'],
    tags: ['React', 'YOLOv8', 'FastAPI', 'OCR'],
    featured: false,
    image: '/assets/projects/license_plate.webp',
    liveDemo: 'https://platepulse-vehicle-intelligence.vercel.app/',
    github: 'https://github.com/sidnei-almeida/platepulse-vehicle-intelligence',
    stack: ['React 19', 'Vite', 'YOLOv8', 'FastAPI', 'OCR / ALPR', 'Render', 'Vercel'],
    highlights: [
      'Two-stage pipeline: YOLOv8 localizes the Mercosul plate, then a dedicated ALPR/OCR service reads the text.',
      'Workspace with a sample rail of 80+ plates, upload and drag-and-drop, and a webcam panel with a live reticle.',
      'Annotated preview, plate crop, OCR text, confidence and detector / OCR runtimes for every inference.',
      'Model page with training metrics and precision curves; session analytics with detection history.',
      'Health-gated boot and API status chips (Online, Partial, Offline) with a Vercel proxy to the Render backend.',
    ],
    facts: [
      { label: 'Plates', value: 'Brazilian Mercosul standard' },
      { label: 'Detector', value: 'YOLOv8' },
      { label: 'OCR', value: 'ALPR service on Render' },
      { label: 'Samples', value: '83 plate images' },
    ],
  },
  {
    id: 'corporate-signal',
    number: '09',
    title: 'Corporate Signal Intelligence',
    shortDescription:
      'Flags unusual moves in public companies\' prices, filings and revenue, then writes an executive brief.',
    fullDescription:
      'Corporate Signal Intelligence watches public companies the way an analyst would, but across every signal at once. Daily prices from Stooq, SEC EDGAR filing activity and quarterly revenue are scored by an Isolation Forest, and unusual combinations surface as events with a severity and a type such as price spike, filing burst or revenue shift. Each company gets an interactive timeline; click any point and Groq\'s Llama 3.3 70B writes an executive briefing with the evidence, a risk interpretation and a monitoring checklist. The model is walked in TypeScript inside Next.js route handlers, so the whole thing deploys as a single Vercel project with PostgreSQL on Neon behind it.',
    category: 'Financial Analytics',
    filterCategories: ['financial', 'ml'],
    tags: ['Next.js', 'FastAPI', 'Scikit-learn', 'Groq'],
    featured: false,
    image: '/assets/projects/corporate_anomaly.webp',
    liveDemo: 'https://corporate-signal-intelligence-dashb.vercel.app/',
    github: 'https://github.com/sidnei-almeida/corporate-signal-intelligence-dashboard',
    stack: ['Next.js 15', 'TypeScript', 'Tailwind', 'Recharts', 'FastAPI', 'Scikit-learn', 'PostgreSQL / Neon', 'Groq'],
    highlights: [
      'Isolation Forest scores anomalies across price, volume, SEC filing activity and revenue signals for public issuers.',
      'Overview with KPI strip, anomaly type distribution, company risk ranking and top events.',
      'Interactive anomaly timeline per company with severity-colored points; click any event to brief it.',
      'One-click AI Executive Briefings: Groq (Llama 3.3 70B) writes a markdown memo with risk interpretation and a monitoring checklist.',
      'The model is walked in TypeScript inside Next.js route handlers, so inference ships with the dashboard.',
    ],
    facts: [
      { label: 'Model', value: 'Isolation Forest' },
      { label: 'Signals', value: 'Stooq prices, SEC EDGAR filings' },
      { label: 'Briefings', value: 'Groq, Llama 3.3 70B' },
      { label: 'Severity', value: 'Critical, High, Medium, Low' },
    ],
  },
  {
    id: 'gray-matter',
    number: '10',
    title: 'Gray Matter LABS',
    shortDescription:
      'A research assistant that searches arXiv, Wikipedia and the web and answers with sources, in a chat.',
    fullDescription:
      'Gray Matter LABS is a research workspace with a chemistry-lab personality. Under the dark glass and the periodic-table branding sits a LangChain agent powered by Llama 3.3 70B through Groq, with arXiv search, Wikipedia lookup, DuckDuckGo live web and a Math.js calculator as tools. Conversations live in multi-session notebooks that auto-title themselves and survive reloads, and the last eight messages travel with each request so the agent keeps context. The React SPA and the Node serverless agent API ship together from one Vercel project, and the UI falls back to a mock agent when the backend is unreachable.',
    category: 'AI / Research Agent',
    filterCategories: ['rag'],
    tags: ['React', 'Groq', 'arXiv', 'AI Agent'],
    featured: false,
    image: '/assets/projects/gray_matter.webp',
    liveDemo: 'https://gray-matter-research-agent.vercel.app/',
    github: 'https://github.com/sidnei-almeida/gray-matter-research-agent',
    stack: ['React 19', 'Vite', 'LangChain', 'Groq', 'arXiv API', 'Wikipedia API', 'Math.js', 'Node serverless'],
    highlights: [
      'ChatGPT-style research workspace with multi-session notebooks, auto-titling and persistence across reloads.',
      'LangChain research agent with arXiv, Wikipedia, DuckDuckGo live web and a scientific calculator as tools.',
      'The last 8 messages travel as conversation history, with a graceful mock fallback when the API is unreachable.',
      'Lab Tools panel with suggested prompts and Lab Vitals charts, in a dark chemistry-lab identity (87 / Gm).',
      'SPA and Node serverless agent API deployed together on Vercel, with optional Tavily search.',
    ],
    facts: [
      { label: 'LLM', value: 'Llama 3.3 70B via Groq' },
      { label: 'Tools', value: 'arXiv, Wikipedia, web, Math.js' },
      { label: 'Agent', value: 'LangChain on Node serverless' },
      { label: 'Sessions', value: 'Local storage, multi-chat' },
    ],
  },
  {
    id: 'rl-portfolio',
    number: '11',
    title: 'RL Portfolio Allocation Dashboard',
    shortDescription:
      'An RL agent that rebalances a stock portfolio, tested with paper trading and risk guardrails.',
    fullDescription:
      'A dashboard for a PPO agent that allocates a five-stock portfolio. The policy was trained separately, exported from ONNX and reimplemented in plain TypeScript, which means no runtime dependencies, deterministic outputs that match ONNX Runtime to around 1e-8, and a full 2,516-day backtest in under 100 milliseconds. The app replays historical Stooq data as a paper-trading session, compares the agent\'s equity curve with buy and hold, and lets you switch between Conservative, Balanced and Aggressive modes that tighten or loosen the guardrails. Portfolio analytics, a policy inspector and a risk-controls page round it out. There is no live broker execution, by design.',
    category: 'Quant / RL',
    filterCategories: ['financial', 'ml'],
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'PPO'],
    featured: false,
    image: '/assets/projects/rl_portfolio.webp',
    liveDemo: 'https://ai-trading-signals-dashboard.vercel.app/',
    github: 'https://github.com/sidnei-almeida/ai-trading-signals-dashboard',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind', 'Recharts', 'Zustand', 'FastAPI', 'PPO / ONNX', 'Neon Postgres'],
    highlights: [
      'PPO policy exported from ONNX and replayed in pure TypeScript: zero runtime dependencies, outputs match ONNX Runtime to about 1e-8.',
      'Historical replay over Stooq data with a day-by-day paper-trading session and a simulated execution queue.',
      'Conservative, Balanced and Aggressive modes drive guardrails and rebalance intensity.',
      'Portfolio analytics: drawdown, return distribution, correlation heatmap and holdings versus PPO targets.',
      'Risk Controls page with guardrail utilization, blocked legs and limit monitoring. No live broker execution.',
    ],
    facts: [
      { label: 'Policy', value: 'PPO, ONNX ported to TypeScript' },
      { label: 'Backtest', value: '2,516 days in under 100 ms' },
      { label: 'Assets', value: 'AAPL, MSFT, GOOGL, AMZN, NVDA' },
      { label: 'Data', value: 'Stooq OHLCV, Neon Postgres' },
    ],
  },
  {
    id: 'roadvision',
    number: '12',
    title: 'RoadVision AI — YOLO Traffic Sign Detection',
    shortDescription:
      'Detects traffic lights, stop signs, speed limits and crosswalks in Brazilian street photos.',
    fullDescription:
      'RoadVision AI covers the whole computer-vision loop for Brazilian road scenes. A custom Ultralytics YOLO model was trained to recognise four classes, traffic lights, stop signs, speed limits and crosswalks, and is served by a FastAPI service with tunable confidence, IoU and image size plus a warm-up endpoint to soften cold starts. The console lets you upload a street photo and inspect bounding boxes, labels, confidence scores and latency on an annotated frame. Weights load from the repository, the training output or a remote URL, and the service ships as a Docker image on Hugging Face Spaces.',
    category: 'Computer Vision',
    filterCategories: ['cv'],
    tags: ['React', 'YOLOv8', 'FastAPI', 'OpenCV'],
    featured: false,
    image: '/assets/projects/roadsign.webp',
    liveDemo: 'https://roadvision-yolo-detection-console.vercel.app/',
    github: 'https://github.com/sidnei-almeida/road_sign_detection_yolo',
    stack: ['React', 'YOLOv8', 'Ultralytics', 'FastAPI', 'OpenCV', 'Docker', 'Hugging Face Spaces'],
    highlights: [
      'Custom Ultralytics YOLO model trained for four classes: traffic light, stop, speed limit and crosswalk.',
      'FastAPI service with tunable confidence, IoU and image size, plus a warm-up endpoint to cut cold starts.',
      'Upload a street scene and inspect bounding boxes, class labels, confidence scores and inference latency.',
      'Weights load from the repo, the training output or a MODEL_URL fallback; Docker image for Hugging Face Spaces.',
      'Covers the full workflow from dataset prep and training notebooks to a dark operations console.',
    ],
    facts: [
      { label: 'Classes', value: 'Traffic light, stop, speed limit, crosswalk' },
      { label: 'Model', value: 'Ultralytics YOLOv8' },
      { label: 'Inference size', value: '416 px' },
      { label: 'Serving', value: 'FastAPI on Hugging Face Spaces' },
    ],
  },
  {
    id: 'cinescope',
    number: '13',
    title: 'CineScope Intelligence',
    shortDescription:
      'Describe a mood, actor or plot and get movie picks with trailers, cast and a match score.',
    fullDescription:
      'CineScope makes a recommender feel like a streaming service. You can type a title, a mood, an actor or a piece of plot; a quantized INT8 BERT model (all-MiniLM-L6-v2) embeds the query with genre, year and title anchors so similar names from different universes do not collide, and an Annoy index over about 30,000 films returns neighbours in under a millisecond. The FastAPI backend stays within 512 MB of RAM and answers in 50 to 100 ms. The React front end enriches every pick with TMDb posters, cast photos, trailers and a match score, and presents it as a featured hero plus a filterable grid.',
    category: 'ML / Recommender',
    filterCategories: ['ml'],
    tags: ['React', 'FastAPI', 'BERT', 'TMDb'],
    featured: false,
    image: '/assets/projects/mocie-recommender.webp',
    liveDemo: 'https://cinescope-semantic-discovery.vercel.app/',
    github: 'https://github.com/sidnei-almeida/tmdb-semantic-recommender',
    stack: ['React', 'FastAPI', 'BERT (all-MiniLM-L6-v2)', 'ONNX INT8', 'Annoy', 'TMDb API', 'Render'],
    highlights: [
      'Semantic search by title, theme, mood, actor or story context over about 30k movies.',
      'Quantized INT8 BERT embeddings (all-MiniLM-L6-v2) with context-aware genre, year and title anchors.',
      'Annoy vector index returns neighbors in sub-millisecond time; the API answers in 50 to 100 ms within 512 MB of RAM.',
      'TMDb enrichment: posters, cast photos, trailers, recommendation sources and match scores.',
      'Featured movie hero and a filterable recommendation grid.',
    ],
    facts: [
      { label: 'Catalog', value: 'About 30k movies' },
      { label: 'Embeddings', value: 'all-MiniLM-L6-v2, INT8 ONNX' },
      { label: 'Index', value: 'Annoy approximate nearest neighbors' },
      { label: 'Latency', value: '50 to 100 ms per request' },
    ],
  },
  {
    id: 'air-deck',
    number: '14',
    title: 'Air-Deck Gesture-Controlled Presentations',
    shortDescription:
      'Present any PDF with hand gestures through the webcam. No clicker, no install, nothing uploaded.',
    fullDescription:
      'Air-Deck lets you present a PDF with nothing but your hands. MediaPipe\'s Hand Landmarker tracks the hand in a dedicated Web Worker, a One Euro Filter smooths the pointer until the lag disappears, and a gesture state machine with confirmation windows and hysteresis makes sure one pose can never trigger another. Pinching with different fingers draws ink, rectangles, ellipses or arrows with live shape recognition; pointing drives a laser or a magnifier; a thumbs-up confirms and an open palm brings up the menu. Slides render client-side with pdf.js, recent decks are cached in IndexedDB, every action has a keyboard fallback and nothing ever leaves the machine.',
    category: 'Computer Vision / HCI',
    filterCategories: ['cv'],
    tags: ['React', 'TypeScript', 'MediaPipe', 'pdf.js', 'Web Workers'],
    featured: false,
    image: '/assets/projects/air-deck.webp',
    liveDemo: 'https://air-deck-eight.vercel.app/',
    github: 'https://github.com/sidnei-almeida/air-deck',
    stack: ['React 19', 'TypeScript', 'Vite', 'MediaPipe Tasks Vision', 'pdf.js', 'Web Workers', 'Motion', 'Vitest'],
    highlights: [
      'MediaPipe Hand Landmarker runs in a dedicated Web Worker and a One Euro Filter smooths the pointer.',
      'Gesture state machine with confirmation windows and hysteresis, so no pose can trigger another action.',
      'Pinch gestures draw ink, rectangles, ellipses and arrows with live shape recognition; shapes can be moved and resized.',
      'Laser pointer and magnifier zoom follow the fingertip, and ink color adapts to slide brightness.',
      'Fully client-side: pdf.js rendering, IndexedDB cache, keyboard fallback and a one-click "Delete my data".',
    ],
    facts: [
      { label: 'Tracking', value: 'MediaPipe Hand Landmarker' },
      { label: 'Gestures', value: '13-pose vocabulary' },
      { label: 'Privacy', value: 'No backend, no uploads' },
      { label: 'Tests', value: 'Vitest on gesture and shape logic' },
    ],
  },
];

/** Optimized WebP paths for project cards (lazy-loaded; not preloaded on home). */
export const projectImagePreloadPaths = projects
  .map((project) => project.image)
  .filter((image): image is string => image != null);

export const featuredProjectImagePreloadPaths = projects
  .filter((project) => project.featured)
  .map((project) => project.image)
  .filter((image): image is string => image != null);

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

/** Archive order: featured first, then by project number (the array order). */
export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
}

/** How many projects each filter returns, computed from the data (never hardcoded). */
export function getFilterCounts(): Record<ProjectFilter, number> {
  const counts = { all: projects.length } as Record<ProjectFilter, number>;
  for (const { value } of PROJECT_FILTERS) {
    if (value !== 'all') counts[value] = projects.filter((project) => project.filterCategories.includes(value)).length;
  }
  return counts;
}

export function projectMatchesFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter === 'all') return true;
  return project.filterCategories.includes(filter);
}

export function getProjectById(id: string | null | undefined): Project | undefined {
  if (!id) return undefined;
  return projects.find((p) => p.id === id);
}

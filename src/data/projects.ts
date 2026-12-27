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
      'Companies drown in documents nobody can find when they matter. DOQYN reads whatever is uploaded, files it, flags deadlines and carries it through review, approval and signature. I built it solo, and it runs in production.',
    category: 'AI SaaS / Document Intelligence',
    filterCategories: ['rag'],
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'LLM / OCR', 'Docker'],
    featured: true,
    image: '/assets/projects/doqyn.webp',
    liveDemo: 'https://app.doqyn.com/',
    github: null,
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB Atlas', 'Redis / BullMQ', 'S3 storage', 'Docker', 'nginx', 'Cloudflare', 'LLM / OCR'],
    highlights: [
      'OCR with a vision fallback reads PDFs, Office files, scans and video.',
      'Questions about a document are answered with evidence from it.',
      'Legally compliant e-signature with a full audit trail.',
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
      'The Chamber publishes every expense as raw yearly files few people will ever open. Chamber Ledger turns them into a dashboard anyone can read, with a three-month forecast and an AI that answers questions about the data.',
    category: 'Data Science / Public Data AI',
    filterCategories: ['ml', 'financial'],
    tags: ['Next.js', 'Python', 'PostgreSQL', 'Groq', 'scikit-learn'],
    featured: true,
    image: '/assets/projects/chamber-ledger.webp',
    liveDemo: 'https://chamber-ledger.vercel.app/',
    github: 'https://github.com/sidnei-almeida/chamber-ledger',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind', 'D3', 'AI SDK', 'Groq', 'Neon Postgres', 'Python', 'Polars', 'scikit-learn'],
    highlights: [
      'A tested pipeline cleans the data and removes personal ids.',
      'The forecast misses by 7%, against 13% for repeating the last month.',
      'The AI never writes SQL, and every amount is checked against the data.',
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
      'DocMind only answers from the documents you gave it. Each group of PDFs is an isolated workspace, so evidence from one project never leaks into another, and a side panel shows how each answer was found.',
    category: 'AI / RAG',
    filterCategories: ['rag'],
    tags: ['React', 'FastAPI', 'FAISS', 'LangChain', 'Groq'],
    featured: true,
    image: '/assets/projects/docmind_image.webp',
    liveDemo: 'https://rag-document-qa-assistant.vercel.app/',
    github: 'https://github.com/sidnei-almeida/rag-document-qa-assistant',
    stack: ['React 19', 'Vite', 'TypeScript', 'FastAPI', 'FAISS', 'LangChain', 'Groq', 'Hugging Face Spaces'],
    highlights: [
      'Citation chips point to the exact page behind each answer.',
      'MMR retrieval picks relevant passages without repeating itself.',
      'Latency, confidence and source passages stay visible.',
    ],
    facts: [
      { label: 'Vector store', value: 'FAISS, one index per workspace' },
      { label: 'Embeddings', value: 'all-MiniLM-L6-v2' },
      { label: 'LLM', value: 'Llama 3.3 70B via Groq' },
      { label: 'Backend', value: 'FastAPI on Hugging Face Spaces' },
    ],
  },
  {
    id: 'enchentes-rs',
    number: '04',
    title: 'Enchentes RS Flood Forecast',
    shortDescription:
      'Where the rivers of a Brazilian state will flood in the next 48 hours, and what the water will reach, on one live map.',
    fullDescription:
      'River readings are public, but they say where the water is, not where it is going. Enchentes RS follows 33 places and 200 more gauges in Rio Grande do Sul, forecasts each river up to 48 hours ahead, and shows how many homes, schools and services the water may reach. It is an independent study and does not replace the Defesa Civil.',
    category: 'Data Science / Flood Risk',
    filterCategories: ['ml'],
    tags: ['Next.js', 'WebGL', 'Python', 'PostgreSQL', 'scikit-learn'],
    featured: false,
    image: '/assets/projects/enchentes-rs.webp',
    liveDemo: 'https://painel-enchentes-rs.vercel.app/',
    github: 'https://github.com/sidnei-almeida/enchentes-rs',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'WebGL 2', 'MapLibre', 'Neon Postgres', 'Python', 'Polars', 'scikit-learn', 'GitHub Actions'],
    highlights: [
      'In tests on past years, 256 of 274 floods had an alarm three hours or more before.',
      'Any river can be raised on the map, and 463 past floods play hour by hour.',
      'A silent gauge is always shown as silent, never as safe.',
    ],
    facts: [
      { label: 'Coverage', value: '33 places, nine river systems' },
      { label: 'Forecast', value: 'Up to 48 hours, every three hours' },
      { label: 'Map', value: 'Moving water in WebGL' },
      { label: 'Database', value: 'Postgres on Neon' },
    ],
  },
  {
    id: 'outbreak-watch',
    number: '05',
    title: 'Outbreak Watch RS Epidemic Forecast',
    shortDescription:
      'Where the next outbreaks may appear in a Brazilian state: seven diseases on one live map, forecast four weeks ahead.',
    fullDescription:
      'Public disease records arrive weeks late and only say what has already happened. Outbreak Watch brings seven diseases together for Rio Grande do Sul and shows where each one is likely to rise next, with alerts, history and every past forecast beside what really happened.',
    category: 'Data Science / Public Health',
    filterCategories: ['ml'],
    tags: ['Next.js', 'WebGL', 'Python', 'PostgreSQL', 'scikit-learn'],
    featured: false,
    image: '/assets/projects/outbreak-watch.webp',
    liveDemo: 'https://outbreak-watch-rs.vercel.app/',
    github: 'https://github.com/sidnei-almeida/outbreak-watch-rs',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'WebGL 2', 'D3', 'Neon Postgres', 'Python', 'Polars', 'scikit-learn', 'GitHub Actions'],
    highlights: [
      'Each disease has its own model, the one that did best in the test.',
      'For dengue, 74% of outbreaks had an alert, and 62% of alerts came true.',
      'A WebGL map and custom charts, drawn like a dot-matrix display.',
    ],
    facts: [
      { label: 'Coverage', value: '7 diseases, 497 municipalities' },
      { label: 'Forecast', value: 'Four weeks ahead, twice a week' },
      { label: 'Models', value: 'Logistic regression, gradient boosting' },
      { label: 'Database', value: 'Postgres on Neon' },
    ],
  },
  {
    id: 'industrial-anomaly',
    number: '06',
    title: 'Real-Time Industrial Anomaly Monitor',
    shortDescription:
      'Watches live factory sensor data and flags the wafers likely to fail before they leave the line.',
    fullDescription:
      "The dashboard replays real semiconductor data as if it were a live feed from a fab. An autoencoder turns each wafer's readings into a 0 to 100 risk score, and anything above 60 raises an alert with a recommended action.",
    category: 'Industrial ML',
    filterCategories: ['industrial', 'ml'],
    tags: ['Next.js', 'FastAPI', 'Keras', 'TensorFlow'],
    featured: false,
    image: '/assets/projects/real-time-industrialk-anomaly.webp',
    liveDemo: 'https://industrial-iot-anomaly-monitor.vercel.app/',
    github: 'https://github.com/sidnei-almeida/industrial-iot-anomaly-monitor',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind', 'Recharts', 'FastAPI', 'Keras', 'TensorFlow', 'PapaParse'],
    highlights: [
      'Operators can pause, reset or inject a real failing wafer.',
      'The event log records severity and scoring source.',
      'A boot screen waits for the model, so cold starts never look broken.',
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
    number: '07',
    title: 'Weapon Threat Detection Console',
    shortDescription:
      'Spots guns and knives in CCTV footage in real time, in the browser, and raises graded threat alerts.',
    fullDescription:
      'The detector runs entirely in the browser, inside a Web Worker. A threat engine then weighs the class, confidence and persistence of each detection and grades the scene from low to critical.',
    category: 'Computer Vision / Security AI',
    filterCategories: ['cv'],
    tags: ['YOLOv8', 'ONNX Runtime', 'Web Workers', 'Node.js'],
    featured: false,
    image: '/assets/projects/weapons.webp',
    liveDemo: 'https://weapon-threat-detection-console.vercel.app/',
    github: 'https://github.com/sidnei-almeida/weapon-threat-detection-console',
    stack: ['YOLOv8', 'ONNX Runtime Web', 'Web Workers', 'Node.js', 'Express', 'Socket.IO', 'Sharp', 'Vercel'],
    highlights: [
      'Six demo CCTV feeds with live bounding boxes.',
      'Moving inference to a worker took the UI from 2 to 60 FPS.',
      'An incident queue handles review and false alarms.',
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
    number: '08',
    title: 'PM Monitor · Real-Time Predictive Maintenance',
    shortDescription:
      'Predicts machine failure from live telemetry so maintenance happens before the breakdown, not after.',
    fullDescription:
      'PM Monitor replays machine readings as live telemetry. An LSTM reads the last 50 steps and estimates the chance of failure, and a maintenance card turns that number into a decision.',
    category: 'Predictive ML',
    filterCategories: ['industrial', 'ml'],
    tags: ['React', 'FastAPI', 'LSTM', 'TensorFlow'],
    featured: false,
    image: '/assets/projects/pm-monitor.webp',
    liveDemo: 'https://lstm-predictive-maintenance-dashboa.vercel.app/',
    github: 'https://github.com/sidnei-almeida/lstm-predictive-maintenance-dashboard',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Recharts', 'FastAPI', 'TensorFlow', 'LSTM', 'NumPy'],
    highlights: [
      'Tool wear, torque and temperature gap explain each score.',
      'Alerts can be filtered by prediction, truth and failure mode.',
      'Inference runs on the server, so no model weights reach the browser.',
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
    number: '09',
    title: 'Visual Anomaly Comparison Lab',
    shortDescription:
      'Compares a product photo with a defect-free reconstruction and highlights the flaw on a heatmap.',
    fullDescription:
      'Quality engineers ask where exactly the defect is. An autoencoder rebuilds each bottle photo as if it were flawless, and the difference between the two becomes a heatmap, a mask and markers over the suspicious areas.',
    category: 'Computer Vision',
    filterCategories: ['cv', 'industrial'],
    tags: ['React', 'PyTorch', 'FastAPI', 'OpenCV'],
    featured: false,
    image: '/assets/projects/visual_anomaly.webp',
    liveDemo: 'https://visual-anomaly-comparison-lab.vercel.app/',
    github: 'https://github.com/sidnei-almeida/visual-anomaly-comparison-lab',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PyTorch', 'ONNX Runtime Web', 'OpenCV', 'Zustand', 'Recharts'],
    highlights: [
      'Original, reconstruction, heatmap and mask sit side by side.',
      'The 1.38M-parameter model runs in the browser through ONNX.',
      'Results match the original Python service to the pixel.',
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
    number: '10',
    title: 'PlatePulse Vehicle Intelligence',
    shortDescription:
      'Reads Brazilian license plates from a photo or webcam: finds the plate, reads the text, logs it.',
    fullDescription:
      'PlatePulse works in two stages: a YOLOv8 detector finds the plate in the full photo, then a dedicated OCR service reads the cropped region. Each result shows its text, confidence and time per stage.',
    category: 'Computer Vision',
    filterCategories: ['cv'],
    tags: ['React', 'YOLOv8', 'FastAPI', 'OCR'],
    featured: false,
    image: '/assets/projects/license_plate.webp',
    liveDemo: 'https://platepulse-vehicle-intelligence.vercel.app/',
    github: 'https://github.com/sidnei-almeida/platepulse-vehicle-intelligence',
    stack: ['React 19', 'Vite', 'YOLOv8', 'FastAPI', 'OCR / ALPR', 'Render', 'Vercel'],
    highlights: [
      'Works with sample plates, uploads or a live webcam.',
      'Separate pages cover training metrics and session history.',
      'Status chips show whether each service is online.',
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
    number: '11',
    title: 'Corporate Signal Intelligence',
    shortDescription:
      'Flags unusual moves in public companies\' prices, filings and revenue, then writes an executive brief.',
    fullDescription:
      'It watches prices, SEC filings and quarterly revenue together. An Isolation Forest flags unusual combinations, such as a price spike or a burst of filings, and places them on a timeline for each company.',
    category: 'Financial Analytics',
    filterCategories: ['financial', 'ml'],
    tags: ['Next.js', 'FastAPI', 'Scikit-learn', 'Groq'],
    featured: false,
    image: '/assets/projects/corporate_anomaly.webp',
    liveDemo: 'https://corporate-signal-intelligence-dashb.vercel.app/',
    github: 'https://github.com/sidnei-almeida/corporate-signal-intelligence-dashboard',
    stack: ['Next.js 15', 'TypeScript', 'Tailwind', 'Recharts', 'FastAPI', 'Scikit-learn', 'PostgreSQL / Neon', 'Groq'],
    highlights: [
      'Click any event to get an AI briefing with evidence and risks.',
      'Companies are ranked by risk, with the top events first.',
      'The model runs in TypeScript, inside the dashboard itself.',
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
    number: '12',
    title: 'Gray Matter LABS',
    shortDescription:
      'A research assistant that searches arXiv, Wikipedia and the web and answers with sources, in a chat.',
    fullDescription:
      'Gray Matter LABS is a research workspace built around a LangChain agent. It chooses between paper search, Wikipedia, the live web and a calculator, and keeps each conversation in its own notebook.',
    category: 'AI / Research Agent',
    filterCategories: ['rag'],
    tags: ['React', 'Groq', 'arXiv', 'AI Agent'],
    featured: false,
    image: '/assets/projects/gray_matter.webp',
    liveDemo: 'https://gray-matter-research-agent.vercel.app/',
    github: 'https://github.com/sidnei-almeida/gray-matter-research-agent',
    stack: ['React 19', 'Vite', 'LangChain', 'Groq', 'arXiv API', 'Wikipedia API', 'Math.js', 'Node serverless'],
    highlights: [
      'Notebooks name themselves and survive a page reload.',
      'The last eight messages give the agent context.',
      'The interface and the agent API deploy as one project.',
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
    number: '13',
    title: 'RL Portfolio Allocation Dashboard',
    shortDescription:
      'An RL agent that rebalances a stock portfolio, tested with paper trading and risk guardrails.',
    fullDescription:
      'A PPO agent allocates a five-stock portfolio, and the dashboard replays historical prices to compare it with buy and hold. The policy was rewritten in plain TypeScript. There is no live broker execution, by design.',
    category: 'Quant / RL',
    filterCategories: ['financial', 'ml'],
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'PPO'],
    featured: false,
    image: '/assets/projects/rl_portfolio.webp',
    liveDemo: 'https://ai-trading-signals-dashboard.vercel.app/',
    github: 'https://github.com/sidnei-almeida/ai-trading-signals-dashboard',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind', 'Recharts', 'Zustand', 'FastAPI', 'PPO / ONNX', 'Neon Postgres'],
    highlights: [
      'Outputs match ONNX Runtime to about 1e-8, with no dependencies.',
      'Three risk modes tighten or loosen the guardrails.',
      'Drawdown, correlation and holdings are tracked against targets.',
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
    number: '14',
    title: 'RoadVision AI — YOLO Traffic Sign Detection',
    shortDescription:
      'Detects traffic lights, stop signs, speed limits and crosswalks in Brazilian street photos.',
    fullDescription:
      'RoadVision covers the whole computer-vision loop, from dataset preparation and training to a live console. Upload a street photo and it returns the signs it found, with boxes, labels, confidence and latency.',
    category: 'Computer Vision',
    filterCategories: ['cv'],
    tags: ['React', 'YOLOv8', 'FastAPI', 'OpenCV'],
    featured: false,
    image: '/assets/projects/roadsign.webp',
    liveDemo: 'https://roadvision-yolo-detection-console.vercel.app/',
    github: 'https://github.com/sidnei-almeida/road_sign_detection_yolo',
    stack: ['React', 'YOLOv8', 'Ultralytics', 'FastAPI', 'OpenCV', 'Docker', 'Hugging Face Spaces'],
    highlights: [
      'Custom YOLO model trained on four road classes.',
      'Confidence, overlap and image size can be tuned.',
      'Ships as a Docker image, with a warm-up call for cold starts.',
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
    number: '15',
    title: 'CineScope Intelligence',
    shortDescription:
      'Describe a mood, actor or plot and get movie picks with trailers, cast and a match score.',
    fullDescription:
      'CineScope makes a recommender feel like a streaming service. A compact BERT model turns your words into a vector, with genre, year and title as anchors, and finds the closest films in under a millisecond.',
    category: 'ML / Recommender',
    filterCategories: ['ml'],
    tags: ['React', 'FastAPI', 'BERT', 'TMDb'],
    featured: false,
    image: '/assets/projects/mocie-recommender.webp',
    liveDemo: 'https://cinescope-semantic-discovery.vercel.app/',
    github: 'https://github.com/sidnei-almeida/tmdb-semantic-recommender',
    stack: ['React', 'FastAPI', 'BERT (all-MiniLM-L6-v2)', 'ONNX INT8', 'Annoy', 'TMDb API', 'Render'],
    highlights: [
      'Search by title, theme, mood, actor or a piece of plot.',
      'The whole API fits in 512 MB of RAM.',
      'TMDb adds posters, cast photos and trailers to every pick.',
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
    number: '16',
    title: 'Air-Deck Gesture-Controlled Presentations',
    shortDescription:
      'Present any PDF with hand gestures through the webcam. No clicker, no install, nothing uploaded.',
    fullDescription:
      'The webcam tracks your hand in a Web Worker, and a filter smooths the pointer. Pinch to draw, point for a laser or magnifier, and open your palm for the menu. A gesture must be confirmed before it triggers anything.',
    category: 'Computer Vision / HCI',
    filterCategories: ['cv'],
    tags: ['React', 'TypeScript', 'MediaPipe', 'pdf.js', 'Web Workers'],
    featured: false,
    image: '/assets/projects/air-deck.webp',
    liveDemo: 'https://air-deck-eight.vercel.app/',
    github: 'https://github.com/sidnei-almeida/air-deck',
    stack: ['React 19', 'TypeScript', 'Vite', 'MediaPipe Tasks Vision', 'pdf.js', 'Web Workers', 'Motion', 'Vitest'],
    highlights: [
      'Draws ink, rectangles, ellipses and arrows with live recognition.',
      'Ink color adapts to the brightness of the slide.',
      'Every action has a keyboard fallback.',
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

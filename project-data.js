const projects = {
  enterprise: [
    {
      id: 'cloudnet',
      title: 'CloudNet – Digital Banking Platform',
      imageurl: 'https://i.postimg.cc/yxcVcZYd/CloudNet.png',
      description: 'A comprehensive, API-driven digital banking platform enabling seamless omnichannel experiences.',
      role: 'Senior Software Developer (Backend)',
      timeline: 'Jan 2023 – Jul 2024',
      platform: 'ASP.NET Core, Oracle',
      client: 'Bank, Non-Banking Financial Institute, MFS, Fintech',
      objective: 'To build a single, powerful digital brain for the bank — a unified platform that lets customers securely access every banking service from their phone or computer, while giving staff a dashboard to monitor activity and generate reports efficiently.',
      problem: 'Customers needed multiple apps or branch visits for different services. For the bank, fragmented systems created operational chaos and slow resolution times.',
      solution: 'We built a comprehensive, all-in-one digital banking platform alongside the CBS system, consolidating every online banking function into a single application, plus an admin/operations panel for staff.',
      technologies: ['ASP.NET Core', 'Oracle PL/SQL', 'Docker', 'RESTful APIs', 'JWT Authentication', 'Microservices', 'Entity Framework'],
      features: {
        'For Bank Customers': {
          icon: 'ph-wallet',
          features: [
            { title: 'Account Management', icon: 'ph-wallet', items: ['View balances', 'View account info', 'Access transaction statements/activity logs'] },
            { title: 'Fund Transfers & Payments', icon: 'ph-arrows-left-right', items: ['Transfer to own and other bank accounts (NPSB)', 'High-value transfers (RTGS, EFT)', 'Send to MFS like bKash, Nagad', 'Pay utility & credit card bills'] },
            { title: 'Credit Card Services', icon: 'ph-credit-card', items: ['View card details', 'Check statements', 'Track spending'] },
            { title: 'Service Requests & Support', icon: 'ph-headset', items: ['Digitally submit card blocks, closures, complaints', 'Submit tax return info', 'Track request status'] },
            { title: 'Security & Control', icon: 'ph-shield-check', items: ['Strong authentication', 'Full activity log'] },
          ],
        },
        'For Bank Staff & Management': {
          icon: 'ph-user-gear',
          features: [
            { title: 'Centralized Operations Dashboard', icon: 'ph-gauge', items: ['Monitor system health', 'Track transaction volumes', 'Monitor user activity'] },
            { title: 'Customer 360 View', icon: 'ph-user-circle', items: ['See profile, accounts, transactions', 'View all past requests'] },
            { title: 'Request Processing Workflow', icon: 'ph-clipboard-text', items: ['Receive, manage, resolve requests', 'Handle blocks & closures in one place'] },
            { title: 'Comprehensive Reporting', icon: 'ph-chart-line-up', items: ['Real-time transaction reports', 'Track growth & request status'] },
            { title: 'Admin Management', icon: 'ph-gear-six', items: ['Manage roles & permissions', 'Configure system settings'] },
          ],
        },
      },
      impact: [
        { value: '10+', text: 'financial institutions onboarded' },
        { value: '40%', text: 'faster service resolution' },
        { value: '↓', text: 'reduced operational costs' },
        { value: '↑', text: 'enhanced security & risk management' },
      ],
    },
    {
      id: 'verifid',
      title: 'VerifID – E-KYC & Digital Onboarding',
      imageurl: 'https://i.postimg.cc/7LRDRV5h/VerifID.png',
      description: 'A comprehensive digital onboarding platform enabling remote or branch account opening with full identity verification and integrated account funding.',
      role: 'Software Developer (Full-Stack)',
      timeline: 'Mar 2021 – Dec 2022',
      platform: 'ASP.NET Core, Oracle',
      client: 'Bank, NBFI, Security Market, Insurance, MFS, Fintech',
      objective: 'Enable users to open accounts remotely or through assisted branch onboarding, with secure identity verification and CBS/payment gateway integration.',
      problem: 'Traditional onboarding required branch visits, manual verification, and paperwork — slow, high-friction, high dropout.',
      solution: 'Dual-mode onboarding: self-onboarding via NID, facial verification and liveness detection; assisted onboarding at branches via NID and fingerprint. OCR extraction, de-dup checks, Porichoy/EC API verification, and automatic CBS account creation.',
      technologies: ['ASP.NET Core', 'Oracle', 'Biometric APIs', 'Fingerprint Devices', 'OCR', 'Facial Recognition', 'Porichoy API', 'SSLCOMMERZ'],
      features: {
        'For Bank Customers': {
          icon: 'ph-users-three',
          features: [
            { title: 'Self-Onboarding', icon: 'ph-device-mobile', items: ['Select product & branch', 'OTP verify mobile', 'OCR-extract NID data', 'Liveness-verified selfie', 'Porichoy API identity check', 'Automatic CBS account creation'] },
            { title: 'Assisted Onboarding', icon: 'ph-buildings', items: ['Branch staff assists', 'OCR-extract NID data', 'Fingerprint capture & EC API check', 'Automatic CBS account creation'] },
          ],
        },
        'For Bank Staff & Management': {
          icon: 'ph-user-gear',
          features: [
            { title: 'Admin Panel', icon: 'ph-gauge', items: ['Daily/weekly/monthly onboarding totals', 'Pending & declined queues', 'Compliance reporting'] },
          ],
        },
      },
      impact: [
        { value: '15 min', text: 'account opening time' },
        { value: '70%', text: 'higher onboarding completion' },
        { value: '100%', text: 'Bangladesh Bank KYC compliance' },
        { value: '85%', text: 'straight-through processing' },
      ],
    },
  ],
  self: [
    {
      id: 'clickkyc',
      title: 'ClickKYC',
      backstory: 'Built alongside ClickNet, this was my way of reimagining the KYC onboarding system I\'d spent years building professionally — this time with Python microservices and Kafka instead of .NET monoliths.',
      description: 'Microservice-based KYC solution using Docker and asynchronous flows via Kafka with mobile/email verification and DIDIT-based customer verification.',
      role: 'Full Stack Developer',
      timeline: 'Jun 2025 – Jul 2025',
      platform: 'FastAPI, React, MySQL, Kafka',
      client: 'Personal Project',
      objective: 'Design a modern, scalable KYC solution with event-driven architecture supporting DIDIT verification, real-time callbacks, and automated account creation.',
      problem: 'Traditional KYC systems are monolithic, hard to scale, and cannot handle real-time identity verification with automated account creation.',
      solution: 'Containerized microservices using Kafka for async communication. DIDIT identity verification, mobile/email validation, automated account creation, PDF generation on success.',
      technologies: ['FastAPI', 'React', 'MySQL', 'Kafka', 'Docker', 'Microservices', 'JWT', 'DIDIT Integration'],
      features: {
        'Customer ID & Account Creation': {
          icon: 'ph-users-three',
          features: [
            { title: 'Self-Onboarding Workflow', icon: 'ph-device-mobile', items: ['Select product & branch', 'Verify mobile & email', 'DIDIT verification + callback', 'Open account, generate PDF on success'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/ClickKYC',
    },
    {
      id: 'clicknet',
      title: 'ClickNet',
      backstory: 'I had years of banking knowledge from my professional experience in Bangladesh. When I started learning Python and React during my master\'s, I wanted a project that combined my domain expertise with the new tech stack — so I rebuilt a full digital banking platform from scratch.',
      description: 'Containerized microservices banking platform with Kafka-based event processing, AI chatbot integration, and full-featured online banking operations.',
      role: 'Full Stack Developer',
      timeline: 'Jun 2025 – Jul 2025',
      platform: 'React, FastAPI, MySQL',
      client: 'Personal Project',
      objective: 'Build a modern online banking platform demonstrating scalable microservices, event-driven design, AI integration, and comprehensive banking operations.',
      problem: 'Many banking platforms rely on legacy systems that are hard to maintain, slow, and provide limited real-time user experiences.',
      solution: 'A complete online banking simulation: authentication, Captcha, CBS integration, fund transfers, AI-powered support, Stripe payments, SMS/email notifications.',
      technologies: ['React', 'FastAPI', 'MySQL', 'Kafka', 'Docker', 'AI Integration', 'RESTful APIs', 'Stripe'],
      features: {
        'For Bank Customers': {
          icon: 'ph-users-three',
          features: [
            { title: 'Account Management', icon: 'ph-wallet', items: ['Sign up with Captcha + CBS verification', 'Forgot password / user ID flows', 'Profile management', 'SMS & email notifications'] },
            { title: 'Banking Operations', icon: 'ph-arrows-left-right', items: ['Find branches & waypoints', 'Fund transfers', 'Add money via Stripe', 'Transaction history & statements'] },
            { title: 'AI & Support', icon: 'ph-robot', items: ['Chat with AI for banking assistance'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/ClickNet',
    },
    {
      id: 'epubdub',
      title: 'EPubDub – Premium EPUB Translation',
      backstory: 'I love reading, and I wanted to read some English e-books in Bengali. When I searched online, I only found paid services for EPUB translation. That felt unnecessary — so I built my own tool that handles it locally, for free, and keeps the book formatting intact.',
      description: 'A sophisticated tool for translating EPUB e-books while preserving structure, styling, and formatting using Hugging Face translation models.',
      role: 'Full Stack Developer',
      timeline: '2025',
      platform: 'Flask, React, Docker',
      client: 'Personal Project',
      objective: 'Build a high-fidelity EPUB translation tool that preserves book structure while leveraging AI translation models.',
      problem: 'Translating e-books typically destroys formatting, chapter boundaries, and styling, resulting in poor-quality translated outputs.',
      solution: 'Semantic-aware chunking respects model token limits without cutting sentences. AI translation via Helsinki-NLP models preserves EPUB structure through extraction and reconstruction.',
      technologies: ['Python', 'Flask', 'React', 'Hugging Face', 'Docker', 'BeautifulSoup', 'ebooklib'],
      features: {
        'Translation Engine': {
          icon: 'ph-translate',
          features: [
            { title: 'Smart Processing', icon: 'ph-brain', items: ['Semantic chunking (300-500 words)', 'Sentence boundary preservation', 'Batch GPU-accelerated translation'] },
            { title: 'Format Preservation', icon: 'ph-file-text', items: ['Chapter and section boundary retention', 'Original styling and CSS preserved', 'EPUB reconstruction from templates'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/EPubDub',
    },
    {
      id: 'folder-lock',
      title: 'Folder Locking System',
      backstory: 'I had sensitive files on my computer that I wanted to protect without uploading anything to the cloud. Most encryption tools are either paid or cracked versions, which I think would compromise my computer. So I built one that does exactly what I need — proper AES-256 encryption with authenticator-based login, right on my desktop.',
      description: 'A secure desktop application to lock and encrypt folders using AES-256 encryption and TOTP multi-factor authentication.',
      role: 'Full Stack Developer',
      timeline: '2025',
      platform: 'FastAPI, React, pywebview',
      client: 'Personal Project',
      objective: 'Create a native desktop application for securely encrypting and locking folders with multi-factor authentication.',
      problem: 'Users need a simple yet secure way to protect sensitive folders on their computers without relying on cloud services.',
      solution: 'A pywebview-based desktop app with AES-256 Fernet encryption, TOTP authentication via QR code, email-based master PIN recovery, and persistent settings.',
      technologies: ['Python', 'FastAPI', 'React', 'pywebview', 'AES-256', 'TOTP', 'Docker'],
      features: {
        'Security': {
          icon: 'ph-shield-check',
          features: [
            { title: 'Encryption & Auth', icon: 'ph-lock-key', items: ['AES-256 Fernet folder encryption', 'TOTP via QR code authenticator', 'Master PIN email recovery', 'Session guards and secure logout'] },
            { title: 'Folder Management', icon: 'ph-folder-lock', items: ['Lock/unlock individual folders', 'Batch lock all open folders', 'Revoke protection permanently', 'Native folder selection dialog'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/Locker',
    },
    {
      id: 'imeet',
      title: 'iMeet – Local AI Meeting Assistant',
      backstory: 'During group meetings at university, I often needed to transcribe discussions. I also thought I could add Bengali-to-English translation — I tend to speak in Bengali when only Bengali groupmates are around, but when I need to share what we discussed with non-Bengali colleagues, I had to translate everything manually. Cloud-based tools felt like a privacy risk, so I built a local-first assistant that handles it all without any data leaving my machine.',
      description: 'A privacy-first meeting assistant providing real-time transcription, translation, and AI-powered action item extraction using local models.',
      role: 'Full Stack Developer',
      timeline: '2025',
      platform: 'FastAPI, React, PostgreSQL',
      client: 'Personal Project',
      objective: 'Build a high-performance, privacy-first meeting assistant that runs entirely on local infrastructure.',
      problem: 'Cloud-based meeting assistants raise privacy concerns and depend on external services for transcription and analysis.',
      solution: 'Local AI processing using Ollama for summaries, Whisper for transcription, and Helsinki-NLP for Bengali-to-English translation, with PostgreSQL for session persistence.',
      technologies: ['FastAPI', 'React', 'PostgreSQL', 'Ollama', 'Whisper', 'Hugging Face', 'WebSocket', 'Docker'],
      features: {
        'AI Capabilities': {
          icon: 'ph-robot',
          features: [
            { title: 'Real-time Processing', icon: 'ph-microphone', items: ['WebSocket-based audio streaming', 'Whisper transcription', 'Bengali-to-English translation', 'Speaker segment grouping'] },
            { title: 'Intelligence', icon: 'ph-brain', items: ['AI meeting summaries via Ollama', 'Action item extraction with owners', 'Markdown report export', 'Session history vault in PostgreSQL'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/iMeet',
    },
    {
      id: 'logdash',
      title: 'LogDash – Log Monitoring Dashboard',
      backstory: 'While working on my microservices projects, I kept jumping between terminal windows, Docker logs, and database queries just to debug one issue. I wanted a single dashboard that streams everything in real-time — so I built one, added AI analysis to help pinpoint errors faster, and created a Python package (iLogger) that lets any of my projects push logs directly to LogDash, giving me a unified monitoring view across all my systems.',
      description: 'A real-time log monitoring application with multi-source support, AI-powered error analysis, and an advanced Material UI dashboard.',
      role: 'Full Stack Developer',
      timeline: '2025',
      platform: 'FastAPI, React, PostgreSQL',
      client: 'Personal Project',
      objective: 'Build a centralized dashboard for real-time log monitoring, searching, and AI-powered analysis from multiple sources.',
      problem: 'Developers struggle with scattered log sources across files, databases, and Docker containers, making debugging slow and fragmented.',
      solution: 'A unified dashboard streaming logs in real-time via WebSockets from file systems, external databases, and Docker containers, with AI-powered error analysis and CSV export.',
      technologies: ['FastAPI', 'React', 'PostgreSQL', 'WebSocket', 'Docker', 'Material UI', 'AG Grid', 'Redux'],
      features: {
        'Monitoring': {
          icon: 'ph-chart-line-up',
          features: [
            { title: 'Multi-Source Ingestion', icon: 'ph-hard-drives', items: ['Automated file log discovery', 'Database log queries', 'Docker container live streams', 'REST API log ingestion'] },
            { title: 'Analysis & Alerts', icon: 'ph-magnifying-glass', items: ['AI-powered error analysis', 'Color-coded log levels', 'Threshold-based alerting', 'CSV data export'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/LogParser',
    },
    {
      id: 'privatecv',
      title: 'PrivateCV – Smart Resume Assistant',
      backstory: 'When I was tailoring my resume for different job applications, I didn\'t want to upload my personal details to online AI tools. Most of them are paid and they lack proper job-specific resume creation. So I built a local-first resume assistant — my data never leaves my machine, and I get ATS-optimized PDFs without paying for a subscription.',
      description: 'An AI-powered resume screening and tailoring application using local LLMs for privacy-focused CV optimization and PDF generation.',
      role: 'Full Stack Developer',
      timeline: '2025',
      platform: 'FastAPI, React, Ollama',
      client: 'Personal Project',
      objective: 'Automate resume screening and tailoring using local AI models to ensure data privacy and zero API costs.',
      problem: 'Job seekers struggle to tailor resumes for specific positions, and existing tools send sensitive personal data to cloud services.',
      solution: 'Local LLM processing via Ollama for CV analysis with six specialized AI tasks: flaw detection, impact rewriting, ATS boosting, hook crafting, experience upgrading, and role tailoring.',
      technologies: ['FastAPI', 'React', 'Ollama', 'Python', 'pdfplumber', 'Markdown-PDF', 'Docker'],
      features: {
        'AI Tailoring': {
          icon: 'ph-magic-wand',
          features: [
            { title: 'Screening & Analysis', icon: 'ph-magnifying-glass', items: ['PDF/DOCX parsing', 'Fuzzy similarity scoring against JD', 'Granular strength/gap breakdown'] },
            { title: 'Optimization Tasks', icon: 'ph-pencil-simple', items: ['Spot flaws and inconsistencies', 'Rewrite for quantifiable impact', 'ATS keyword boosting', 'Professional summary generation', 'Clean PDF export'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/PrivateCV',
    },
    {
      id: 'textify',
      title: 'Textify',
      backstory: 'I write first drafts the way thoughts come to my mind — no grammar, no structure, just raw ideas. Then I polish it with AI. I built Textify so I could do exactly that locally using a local LLM, keeping my writing private and not depending on any cloud service.',
      description: 'A privacy-focused desktop utility for enhancing or rewriting text from any application using local AI models with one-click replacement.',
      role: 'Full Stack Developer',
      timeline: '2025',
      platform: 'Python, pywebview, Ollama',
      client: 'Personal Project',
      objective: 'Build a seamless desktop tool for AI-powered text enhancement that works across any application.',
      problem: 'Users need quick text improvements across different applications without copying text to web-based AI services.',
      solution: 'A desktop utility with global hotkey capture, multiple rewriting styles (Polish, Professional, Email, Research, Simplify), and local Ollama processing with one-click text replacement.',
      technologies: ['Python', 'Ollama', 'OpenAI API', 'pywebview', 'REST APIs'],
      features: {
        'Text Enhancement': {
          icon: 'ph-text-aa',
          features: [
            { title: 'Rewriting Modes', icon: 'ph-pencil-simple', items: ['Polish for clarity and flow', 'Professional business tone', 'Email draft conversion', 'Academic research style', 'Simplify complex text'] },
            { title: 'Desktop Integration', icon: 'ph-desktop', items: ['Global hotkey text capture', 'One-click replace in original app', 'Multi-provider support (Ollama/OpenAI)', 'System theme-aware design'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/Textify',
    },
  ],
  university: [
    {
      id: 'educhat',
      title: 'EduChat – Socratic Tutoring System',
      backstory: 'During my studies at Tampere University, I got this idea from a teacher while doing a course under her. She wanted to develop an existing project whose initial structure was built by previous students. The goal was to take it further — engaging students with AI through chat-as-exercise, RAG-based conversations, and Socratic questioning. It was a group project where I worked with several individuals, and we ultimately integrated it with A+ (Plussa), Tampere University\'s learning management system.',
      description: 'A Socratic tutoring system using RAG and local LLMs to foster constructivist learning through guided questioning rather than direct answers.',
      role: 'Developer & Researcher',
      timeline: 'Dec 2023 – Present',
      platform: 'Django, React, PostgreSQL',
      client: 'Tampere University',
      objective: 'Develop a sovereign, in-house AI tutoring system that promotes higher-order thinking through Socratic questioning while ensuring data privacy and academic integrity.',
      problem: 'Commercial AI chatbots prioritize immediate answers, encouraging passive learning and raising concerns about academic integrity, data privacy, and cognitive offloading in higher education.',
      solution: 'A Socratic chatbot embedded in the Plussa LMS via LTI, using Retrieval-Augmented Generation to ground responses in instructor-uploaded course materials. The system introduces cognitive friction, requiring students to articulate and defend their hypotheses rather than receiving direct answers.',
      technologies: ['Django', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'LangChain', 'Llama 3.1', 'RAG', 'LTI'],
      features: {
        'Socratic Tutoring': {
          icon: 'ph-chats-circle',
          features: [
            { title: 'AI-Guided Learning', icon: 'ph-brain', items: ['Socratic questioning over direct answers', 'RAG-grounded responses from course materials', 'Adaptive difficulty (basic/intermediate/advanced)', 'Semantic evaluation of free-text responses'] },
            { title: 'Chat-as-an-Exercise', icon: 'ph-exam', items: ['Structured chat workflow with question bank', 'Correctness-based hint and feedback system', 'Configurable stopping conditions', 'Automated grading and scoring'] },
          ],
        },
        'EduLens Analytics': {
          icon: 'ph-chart-bar',
          features: [
            { title: 'Educator Tools', icon: 'ph-user-gear', items: ['Document ingestion for RAG pipeline', 'Student interaction analytics', 'Course/module/exercise scoping', 'LMS integration via LTI 1.1'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/ChatBot',
      publication: 'SIGCSE TS 2027 – ACM Technical Symposium on Computer Science Education',
    },
    {
      id: 'mindflow',
      title: 'MindFlow',
      backstory: 'During my studies at Tampere University, I got this idea from a teacher and a fellow coursemate. They noticed that evaluating how well students understand concept relationships is really subjective and time-consuming, and suggested building a tool where students create visual concept maps and get instant AI feedback grounded in the actual course materials — no more waiting days for a grade.',
      description: 'A full-stack platform for building and AI-evaluating educational concept flow graphs with RAG-based grounding and weighted scoring.',
      role: 'Full Stack Developer',
      timeline: '2025',
      platform: 'FastAPI, React, PostgreSQL',
      client: 'Tampere University',
      objective: 'Build a platform where students construct concept flow graphs that are evaluated by AI against uploaded course documents.',
      problem: 'Evaluating student understanding of concept relationships is subjective and time-consuming for educators.',
      solution: 'A drag-and-drop mindmap editor with AI evaluation using a fine-tuned LLM (kiran2.0). RAG ensures grounding in course materials, and a hybrid scoring system blends deterministic rules with LLM assessment.',
      technologies: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'Ollama', 'Hugging Face', 'Docker'],
      features: {
        'Platform': {
          icon: 'ph-tree-structure',
          features: [
            { title: 'Mindmap Editor', icon: 'ph-flow-arrow', items: ['Drag-and-drop canvas with ReactFlow', 'Hierarchical ELK layouts', 'Minimap and keyboard shortcuts', 'Multi-select and controls registry'] },
            { title: 'AI Evaluation', icon: 'ph-brain', items: ['RAG-grounded topic extraction', 'Semantic topic matching via cosine similarity', 'Hybrid rule-based + LLM scoring', 'Fine-tuned kiran2.0 model on 5K samples'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/MIndFlow',
    },
    {
      id: 'tourism-dashboard',
      title: 'Tourism Insight Dashboard',
      backstory: 'My first project in Java. After moving to Finland for my master\'s, this was the perfect opportunity to learn a new language while building something useful — a dashboard pulling real data from Finnish public APIs to visualize tourism trends, weather, and economic impact across the country.',
      description: 'An interactive JavaFX platform providing insights into tourism trends, weather forecasts, traffic data, and economic impact across Finland.',
      role: 'Full Stack Developer',
      timeline: '2024 – 2025',
      platform: 'JavaFX, Java',
      client: 'Tampere University',
      objective: 'Create an interactive platform analyzing tourism trends with real-time weather, traffic, and economic data for informed travel decisions.',
      problem: 'Travelers and stakeholders lack a unified platform to analyze tourism trends, weather conditions, and economic impact across Finnish regions.',
      solution: 'A JavaFX MVC application integrating Statistics Finland, DigiTraffic, and VisitFinland APIs with interactive charts, tables, and user preference saving via Java Preferences API.',
      technologies: ['Java', 'JavaFX', 'Gson', 'Apache HTTPComponents', 'MVC', 'JUnit', 'SOLID Principles'],
      features: {
        'Dashboard Views': {
          icon: 'ph-chart-pie-slice',
          features: [
            { title: 'Data Visualization', icon: 'ph-chart-line-up', items: ['Visitor trend line charts', 'Trip purpose pie charts', 'Economic impact analysis', 'Weather and traffic tables'] },
            { title: 'Interactive Filters', icon: 'ph-funnel', items: ['City and region selection', 'Season and trip type filters', 'Year-based analysis', 'Saved user preferences'] },
          ],
        },
      },
      github: 'https://github.com/Samith-Pantho/Tourism-Insight-Dashboard',
    },
    {
      id: 'bluff-game',
      title: 'Bluff Game',
      backstory: 'A group project where I worked on the backend and the security layer. We chose this topic because we wanted to build something different that combined our varied technology backgrounds — game development, networking, and server-side security all in one project.',
      description: 'A strategic 1v1 multiplayer deception game with real-time server-based turn management, lobby system, and matchmaking.',
      role: 'Backend & Security Developer',
      timeline: '2025',
      platform: 'Unity, FastAPI, Docker',
      client: 'Tampere University',
      objective: 'Build a real-time multiplayer deception game with secure server-authoritative logic and turn-based gameplay.',
      problem: 'Creating a fair multiplayer game requires server-authoritative logic to prevent cheating, with real-time communication for seamless gameplay.',
      solution: 'A Unity game client paired with a Dockerized FastAPI backend handling registration, lobby matchmaking, challenge/accept flow, and secure server-side score tracking.',
      technologies: ['Unity', 'C#', 'FastAPI', 'Docker', 'WebSocket', 'REST APIs'],
      features: {
        'Multiplayer': {
          icon: 'ph-game-controller',
          features: [
            { title: 'Game Mechanics', icon: 'ph-dice-five', items: ['Dice roll with bluff or truth', 'Believe or call bluff decisions', 'Score tracking to max score', 'Server-enforced turn flow'] },
            { title: 'Online System', icon: 'ph-users-three', items: ['User registration and login', 'Lobby with available players', 'Challenge and accept system', 'Real-time multiplayer via server'] },
          ],
        },
      },
    },
  ],
};

const skillGroups = [
  { title: 'Backend', items: [
    { icon: 'ph-code', label: 'ASP.NET Core' }, { icon: 'ph-code', label: 'C#' }, { icon: 'ph-code', label: 'Python (FastAPI)' },
    { icon: 'ph-code', label: 'Django' }, { icon: 'ph-database', label: 'Entity Framework' }, { icon: 'ph-database', label: 'PL/SQL' },
    { icon: 'ph-hard-drives', label: 'WCF' }, { icon: 'ph-code', label: 'Java' },
  ]},
  { title: 'Frontend', items: [
    { icon: 'ph-browser', label: 'React' }, { icon: 'ph-code', label: 'TypeScript' }, { icon: 'ph-desktop', label: 'JavaFX' },
    { icon: 'ph-lightning', label: 'Vite' }, { icon: 'ph-paint-brush', label: 'Tailwind CSS' }, { icon: 'ph-game-controller', label: 'Unity (C#)' },
  ]},
  { title: 'AI & Machine Learning', items: [
    { icon: 'ph-robot', label: 'Ollama' }, { icon: 'ph-link', label: 'LangChain' }, { icon: 'ph-database', label: 'RAG' },
    { icon: 'ph-brain', label: 'Hugging Face' }, { icon: 'ph-microphone', label: 'Whisper' }, { icon: 'ph-openai-logo', label: 'OpenAI' },
  ]},
  { title: 'Architecture & Practices', items: [
    { icon: 'ph-tree-structure', label: 'Microservices' }, { icon: 'ph-plugs-connected', label: 'RESTful APIs' }, { icon: 'ph-cube', label: 'SOLID Principles' },
    { icon: 'ph-hard-drives', label: 'MVC' }, { icon: 'ph-arrows-split', label: 'Event-Driven' }, { icon: 'ph-plugs-connected', label: 'WebSocket' },
  ]},
  { title: 'Databases', items: [
    { icon: 'ph-database', label: 'Oracle' }, { icon: 'ph-database', label: 'MySQL' }, { icon: 'ph-database', label: 'PostgreSQL' },
    { icon: 'ph-database', label: 'pgvector' }, { icon: 'ph-database', label: 'SQLAlchemy' },
  ]},
  { title: 'DevOps & Tools', items: [
    { icon: 'ph-cube-transparent', label: 'Docker' }, { icon: 'ph-waveform', label: 'Apache Kafka' }, { icon: 'ph-git-branch', label: 'Git' },
    { icon: 'ph-cloud', label: 'Azure' }, { icon: 'ph-arrows-clockwise', label: 'CI/CD' }, { icon: 'ph-gear-six', label: 'Nginx' },
  ]},
];

const experience = [
  { date: 'SEP 2024 – FEB 2025', org: 'FinTechHub Limited – Bangladesh (Remote)', role: 'Junior Assistant Vice President (Banking Solutions)', desc: 'Designed and developed enterprise-grade .NET Core solutions for digital banking. Provided architectural leadership and mentored junior developers.' },
  { date: 'MAY 2022 – JUL 2024', org: 'LEADS Corporation Limited – Bangladesh', role: 'Senior Software Engineer (Banking Solutions)', desc: 'Led .NET Core development of large-scale digital banking and E-KYC solutions. Mentored engineers and enforced code quality standards.' },
  { date: 'NOV 2019 – APR 2022', org: 'LEADS Corporation Limited – Bangladesh', role: 'Software Engineer (Banking Solutions)', desc: 'Built and optimized ASP.NET Core web applications for financial services. Designed secure APIs, dashboards, and banking integrations.' },
];

const education = [
  { date: 'AUG 2024 – PRESENT', title: 'Master of Science, Software, Web & Cloud', org: 'Tampere University, Finland' },
  { date: 'JAN 2016 – JAN 2020', title: 'Bachelor of Science, Computer Science & Software Engineering', org: 'American International University of Bangladesh' },
];

const expertiseTags = ['Backend Development', 'System Architecture', 'ASP.NET Core', 'Microservices', 'API Design', 'Database Design', 'Docker', 'Kafka', 'PL/SQL', 'Entity Framework', 'WCF', 'MVC', 'RESTful APIs', 'SOLID Principles', 'Documentation', 'Quality Assurance'];

const bookGenres = ['Science Fiction', 'Thriller', 'Adventure', 'Psychological'];

const bengaliBooks = [
  'পথের পাঁচালী – Bibhutibhushan Bandyopadhyay',
  'সত্যান্বেষী – Sunil Gangopadhyay',
  'হিমু সিরিজ – Humayun Ahmed',
  'মিসির আলি সিরিজ – Humayun Ahmed',
  'মাসুদ রানা সিরিজ – Kazi Anwar Hossain',
  'সায়েন্স ফিকশন সিরিজ – Muhammed Zafar Iqbal',
];

const internationalBooks = ['Harry Potter series – J.K. Rowling', 'Twilight saga – Stephenie Meyer', 'The Da Vinci Code – Dan Brown', 'Angels & Demons – Dan Brown', 'The Lost Symbol – Dan Brown'];

const galleryImages = [
  { src: 'https://i.postimg.cc/C16PnXkN/1.avif', alt: 'Pori Beach' },
  { src: 'https://i.postimg.cc/NF3dpXN2/2.jpg', alt: 'Stairs' },
  { src: 'https://i.postimg.cc/pTpNSDBs/3.jpg', alt: 'Porvoo' },
  { src: 'https://i.postimg.cc/L8Tr6yCy/4.jpg', alt: 'Winter Road' },
  { src: 'https://i.postimg.cc/QNTwWNYK/5.jpg', alt: 'Winter Sunset' },
  { src: 'https://i.postimg.cc/hGYZfN90/6.jpg', alt: 'After snowfall' },
  { src: 'https://i.postimg.cc/BnYMVRwG/7.jpg', alt: 'Helsinki road' },
  { src: 'https://i.postimg.cc/029n29Ts/8.jpg', alt: 'Autumn' },
  { src: 'https://i.postimg.cc/zv8CBkPj/9.jpg', alt: 'Ferris wheel' },
];

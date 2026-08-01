export const projectsData = [
  {
    id: "fake-news-detector",
    title: "Fake News Detection System",
    category: "Featured Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop",
    problem: "Misinformation spreads rapidly across social media platforms, making manual verification of news articles inefficient and error-prone.",
    solution: "Built a high-accuracy Machine Learning pipeline combining NLP TF-IDF vectorization with Support Vector Machines (SVM) wrapped in an interactive Streamlit UI for real-time article verification.",
    features: [
      "Real-time NLP textual preprocessing & tokenization",
      "TF-IDF n-gram feature extraction pipeline",
      "Support Vector Machine (SVM) binary classifier with probability scoring",
      "Streamlit dynamic dashboard with confidence metrics"
    ],
    tags: ["Python", "NLP", "Machine Learning", "SVM", "TF-IDF", "Streamlit"],
    demo: "https://news-detection-fake-real.onrender.com",
    github: "https://github.com/HarshaAdapa7/NEWS-DETECTION-FAKE-REAL-",
    architecture: {
      diagram: "Raw Text Input ➔ Preprocessing & Tokenization ➔ TF-IDF Vectorizer ➔ SVM Classification Model ➔ Confidence Score Output ➔ Streamlit Dashboard UI",
      details: [
        "Data Cleaning: Lowercasing, stopword removal, lemmatization via NLTK.",
        "Vectorization: TF-IDF matrix computation with unigram & bigram features.",
        "Inference: Trained SVM classifier model yielding >92% validation accuracy."
      ]
    }
  },
  {
    id: "traffic-management",
    title: "AI-Powered Traffic Management System",
    category: "Featured Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=800&auto=format&fit=crop",
    problem: "Fixed-timer traffic lights cause unnecessary congestion, fuel waste, and emergency vehicle delays at busy urban intersections.",
    solution: "Engineered a real-time computer vision system using OpenCV & queue-based simulation that dynamically calculates lane density and optimizes green-light timings for 4-way intersections.",
    features: [
      "Real-time vehicle counting and density calculation",
      "Dynamic signal timing algorithm based on queue length",
      "4-way intersection matrix logic simulation",
      "Emergency vehicle priority pathing support"
    ],
    tags: ["Python", "OpenCV", "Computer Vision", "AI", "Traffic Simulation", "Queue Matrix"],
    github: "https://github.com/HarshaAdapa7/Trafic-Management-System-",
    architecture: {
      diagram: "Video Feed ➔ Frame Capture ➔ OpenCV Vehicle Contour Detection ➔ Queue Length Evaluator ➔ Dynamic Signal Matrix ➔ Intersection Dashboard UI",
      details: [
        "Vision Engine: Background subtraction and bounding-box vehicle tracking.",
        "Logic Controller: Priority queue evaluation algorithm recalculating cycle time every 15s."
      ]
    }
  },
  {
    id: "arogya-mitra",
    title: "Arogya Mitra AI Healthcare Assistant",
    category: "Featured Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
    problem: "Lack of immediate, localized medical advice and hospital discovery guidance, especially for rural or non-English speaking patients.",
    solution: "Developed a multi-modal healthcare assistant leveraging Azure AI Cognitive Services to provide voice and text diagnostic guidance, medicine schedules, and nearby hospital discovery.",
    features: [
      "Multilingual voice-to-text speech processing using Azure AI",
      "Symptom checker with triage recommendations",
      "Geolocation-based nearby hospital & clinic discovery",
      "Interactive medicine reminder schedule manager"
    ],
    tags: ["Azure AI", "NLP", "Speech Recognition", "Healthcare Tech", "React"],
    demo: "https://1drv.ms/v/c/11e9fc7af942e3f1/IQBW5KPC7IiNSoM1W-Bzxh1IAak3eFN8XW6L9Umr_sEjjZc",
    architecture: {
      diagram: "Voice/Text Input ➔ Azure Speech-to-Text ➔ Azure Cognitive Services NLP ➔ Medical Intent Parsing ➔ Hospital Geo API ➔ Audio/Text Response UI",
      details: [
        "Speech Processing: Azure Speech SDK for real-time transcription.",
        "Location Engine: Geo-coordinates lookup paired with hospital dataset."
      ]
    }
  },
  {
    id: "blogging-platform",
    title: "AI-Enhanced Social Blogging Platform",
    category: "Featured Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=800&auto=format&fit=crop",
    problem: "Content creators lack real-time engagement feedback and AI writing assistance to draft articles faster.",
    solution: "Built a full-stack blogging ecosystem with live reader metrics, floating clap animations, speech-to-text dictation, and JWT auth.",
    features: [
      "Real-time WebSocket reader count & interaction tracking",
      "AI voice dictation for rapid article drafting",
      "Floating applause animations & interactive bookmarking",
      "Secure JWT authentication & MongoDB data persistence"
    ],
    tags: ["React", "Node.js", "Express.js", "WebSockets", "AI Dictation", "JWT"],
    github: "https://github.com/HarshaAdapa7/Blogging-Platform",
    architecture: {
      diagram: "React Frontend ➔ Express REST API ➔ JWT Auth Middleware ➔ WebSocket Server ➔ MongoDB ➔ Speech Dictation Engine",
      details: [
        "Real-Time Engine: Socket.io broadcasting view count state changes.",
        "Auth Pipeline: Bcrypt hashed passwords with JWT bearer tokens."
      ]
    }
  },
  {
    id: "earthquake-analytics",
    title: "Global Earthquake Analytics Dashboard",
    category: "Featured Projects",
    status: "Production",
    thumbnail: "https://images.unsplash.com/photo-1508873696983-2df515122519?q=80&w=800&auto=format&fit=crop",
    problem: "Raw seismic data is complex and difficult for researchers to spot geographic trends and depth correlations quickly.",
    solution: "Constructed comprehensive Power BI analytical dashboards displaying global seismic trends, fault line heatmaps, and magnitude distribution.",
    features: [
      "Interactive global seismic heatmap",
      "Seismic depth vs magnitude correlation scatter plots",
      "Time-series trend analysis across fault lines",
      "Filtered region-wise emergency readiness indices"
    ],
    tags: ["Power BI", "Data Analytics", "Data Visualization", "Geospatial Analysis"],
    demo: "https://drive.google.com/drive/folders/1qrqvhexYQeRKScBehFwiPXiQ6ZmkNppI",
    github: "https://github.com/HarshaAdapa7/Earth-Quake-Analysis",
    architecture: {
      diagram: "USGS Seismic Dataset ➔ Data Cleaning & ETL Pipeline ➔ Power BI Data Model ➔ DAX Calculations ➔ Interactive Dashboard Reports",
      details: [
        "ETL Pipeline: Automated data transform step resolving missing coordinates.",
        "Analytics: Custom DAX formulas calculating rolling average magnitude."
      ]
    }
  },
  {
    id: "rag-doc-agent",
    title: "RAG Document Intelligence Agent",
    category: "Currently Building",
    status: "In Development",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    problem: "Enterprise teams struggle to search and query thousands of internal PDFs with strict factual accuracy.",
    solution: "Developing a hybrid RAG system using LangChain, FastEmbed, ChromaDB vector store, and FastAPI to answer natural language questions with source page citations.",
    features: [
      "Hybrid Semantic & BM25 keyword search",
      "Vector embeddings using ChromaDB local instance",
      "LangChain RAG pipeline with source page citation",
      "FastAPI backend with streaming response generation"
    ],
    tags: ["FastAPI", "Python", "RAG", "LangChain", "ChromaDB", "PyTorch", "LLMs"],
    github: "https://github.com/HarshaAdapa7",
    architecture: {
      diagram: "PDF Uploader ➔ Recursive Text Splitter ➔ HuggingFace Embedding ➔ ChromaDB Vector Index ➔ LangChain Query Pipeline ➔ Citation Stream UI",
      details: [
        "Vector Engine: ChromaDB vector store with cosine similarity score threshold.",
        "API: FastAPI streaming endpoint returning chunk context + source metadata."
      ]
    }
  },
  {
    id: "llm-code-assistant",
    title: "Multi-Agent Code Review & Repair System",
    category: "Upcoming Projects",
    status: "Upcoming",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    problem: "Manual code reviews take significant developer hours and miss subtle security or edge-case bugs.",
    solution: "Planning a stateful multi-agent system powered by LangGraph that autonomously parses pull requests, detects lints, writes unit tests, and proposes patches.",
    features: [
      "Multi-agent workflow orchestration via LangGraph",
      "AST code parsing & static vulnerability scanner",
      "Automated unit test generation for uncovered paths",
      "GitHub PR Bot integration for automated feedback"
    ],
    tags: ["LangGraph", "AI Agents", "Python", "Docker", "LLMs", "FastAPI"],
    github: "https://github.com/HarshaAdapa7",
    architecture: {
      diagram: "GitHub Webhook ➔ Code Analyzer Agent ➔ Security Inspector Agent ➔ Test Generator Agent ➔ Supervisor Agent ➔ PR Comment Bot",
      details: [
        "State Graph: LangGraph directed graph managing agent memory and step retries."
      ]
    }
  }
];

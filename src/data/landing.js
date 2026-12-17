// Content for the three priority courses: the Google Ads landing pages at /lp/...
// (src/pages/LandingPage.jsx), the homepage cards and the syllabus PDFs.
//
// Every fact left as null in `facts` is not shown anywhere on the website. Fill it
// in here once it is final and it appears on the pages. `pending` is our own
// reference list of what is still to be confirmed; it is never shown.
// After changing a syllabus run: python scripts/generate-syllabus.py

export const MODE = 'Classroom in Kondapur or live online';
const MODE_POINT = 'Classroom in Kondapur, Hyderabad, or online';

const emptyFacts = {
  duration: null, // e.g. '16 weeks, 120 hours'
  nextBatch: null, // e.g. '19 January 2027, 7 to 9 pm, Monday to Friday'
  fee: null, // e.g. '₹60,000, or EMI from ₹5,000 a month'
  certificate: null, // who issues it and what it states
  batchSize: null, // e.g. 'Up to 20 students'
  // { name, experience, photo: '/assets/trainers/name.webp', video: 'https://...' }
  trainer: null,
};

const DEMO_FAQ = { q: 'Can I attend a demo class first?', a: 'Yes. Submit the form and our team will call to schedule it.' };
const MODE_FAQ = { q: 'Is it classroom or online?', a: 'Both. Attend at our Kondapur, Hyderabad classroom or join live online. Our team will share the batch timings when they call you.' };
const COMMON_PENDING = ['Official course name', 'Trainer approval of every module', 'Class mode: classroom, online or hybrid'];

const list = (s) => s.split('; ');

export const LANDING = [
  {
    key: 'fde',
    slug: 'forward-deployed-engineer',
    courseSlug: 'forward-deployed-engineer',
    name: 'Forward Deployed Engineer (FDE)',
    card: {
      tag: 'Most in demand',
      summary: 'Python, APIs, LLMs, RAG, agents and deployment. Learn to take AI from demo to a working business system.',
      button: 'View FDE Course',
    },
    seoTitle: 'Forward Deployed Engineer (FDE) Course Hyderabad | CodeBoomz',
    seoDescription: 'Learn Python, APIs, LLMs, RAG and AI agents, then build and deploy real AI apps. Project-based FDE training in Kondapur, Hyderabad. Book a free demo.',
    h1: 'Forward Deployed Engineer (FDE) Course in Hyderabad',
    sub: 'Learn to take AI from a working demo to a live system a business can rely on: Python, APIs, LLMs, RAG, agents and deployment, built through real projects.',
    points: [
      'Build and deploy AI applications, not just prompts',
      'Python, FastAPI, RAG, AI agents and MCP in one program',
      'Project-based, ending with a deployed capstone',
      MODE_POINT,
    ],
    about: {
      title: 'What is an FDE?',
      text: 'A Forward Deployed Engineer works directly with a customer, understands the business problem, then builds, connects and ships the AI solution. The role is part software engineer, part consultant. It began at Palantir and has spread to AI companies and IT services firms. This course trains the engineering side of that job: the code, the data, the deployment and the clear handover.',
    },
    showRole: true,
    // Shown only when sourceUrl is filled in with the article that reports the figure.
    demand: { text: 'FDE job postings in India grew nearly 19x in a year (Indeed, June 2026)', sourceUrl: null },
    outcomes: [
      'Write clean Python and build APIs with FastAPI',
      'Connect a database and an LLM to a working app',
      'Build a RAG assistant that answers from company documents',
      'Build an AI agent that calls tools and asks a human before risky actions',
      'Test, measure and monitor AI output so it can be trusted',
      'Deploy with Docker and explain the system to a non-technical customer',
    ],
    modules: [
      ['Python and engineering basics', list('Python syntax, functions and OOP; Files and error handling; Git and GitHub; Virtual environments')],
      ['SQL, databases and APIs', list('SQL queries and joins; PostgreSQL; REST and FastAPI; Request validation; Authentication')],
      ['Generative AI and LLMs', list('Tokens, embeddings and context window; Prompt design; Structured JSON output; Function calling; LLM API calls')],
      ['Retrieval-Augmented Generation (RAG)', list('Document loading and chunking; Embeddings and vector databases; Retrieval; Grounded answers with sources; Measuring answer quality')],
      ['AI agents and workflows', list('Agent loop and tool use; LangChain and LangGraph; State; Human-in-the-loop approval; MCP servers and clients')],
      ['Evaluation, safety and cost', list('Test sets and LLM-as-judge; Guardrails; Prompt-injection basics; Logging and tracing; Model choice and cost tracking')],
      ['Deployment and customer delivery', list('Docker; Cloud deployment basics; Environment variables; Monitoring; Requirements gathering; Demo and handover documents')],
      ['Capstone', list('One end-to-end AI system built from a customer brief, reviewed and presented')],
    ],
    tools: ['Python', 'SQL', 'PostgreSQL', 'FastAPI', 'Git', 'Docker', 'LangChain', 'LangGraph', 'MCP', 'Vector database', 'LLM APIs'],
    projects: [
      ['Document Q&A assistant', 'Answers questions from a set of PDF files and shows its sources.', 'Python, embeddings, RAG'],
      ['Customer support assistant', 'Replies to customer questions using a knowledge base.', 'RAG, LLM APIs, FastAPI'],
      ['API-connected agent', 'Books or updates records, but only after a person approves.', 'LangGraph, tool use, REST APIs'],
      ['Workflow automation', 'Sorts incoming emails or support tickets and routes them.', 'Agents, structured output'],
      ['Capstone', 'A deployed AI app with a short handover document.', 'Docker, deployment, documentation'],
    ],
    audience: ['CS, IT and engineering graduates and final-year students', 'Freshers who know basic programming', 'Working developers moving into AI'],
    prerequisites: ['Basic programming in any language', 'Python is taught from the start'],
    roles: ['AI Application Developer', 'Solutions Engineer', 'Implementation Engineer', 'Applied AI Engineer', 'Forward Deployed Engineer (entry level)'],
    facts: { ...emptyFacts },
    faq: [
      { q: 'What is a Forward Deployed Engineer?', a: 'An engineer who works with a customer to build, deploy and support an AI solution for their business problem.' },
      { q: 'Is this course for freshers?', a: 'Yes, if you know basic programming. Python is covered from the start.' },
      { q: 'Do I need to know AI already?', a: 'No. LLMs, RAG and agents are taught step by step.' },
      { q: 'What will I build?', a: 'A document assistant, a support assistant, an API-connected agent and a deployed capstone.' },
      MODE_FAQ,
      { q: 'How is this different from a Generative AI course?', a: 'This program adds APIs, databases, evaluation, deployment and customer delivery. The Generative AI course focuses on LLMs, RAG, LangChain, LangGraph and MCP.' },
      { q: 'Will I get a certificate?', a: null, fact: 'certificate' },
      DEMO_FAQ,
    ],
    pending: [...COMMON_PENDING, 'Python bridge week, or Python from the start', 'Vector database: ChromaDB or pgvector', 'LLM APIs: OpenAI, Claude or Gemini', 'Overlap with the Generative AI course', 'Source link for the 19x job postings figure'],
  },
  {
    key: 'python',
    slug: 'python-full-stack-ai-ml',
    courseSlug: 'python-full-stack-ai-ml',
    name: 'Python Full Stack with AI & ML',
    card: {
      tag: null, // 'Beginner friendly' once confirmed
      summary: 'HTML, CSS, JavaScript, React, Python, SQL, then machine learning and generative AI in real apps.',
      button: 'View Full Stack Course',
    },
    seoTitle: 'Python Full Stack Course with AI & ML Hyderabad | CodeBoomz',
    seoDescription: 'Learn Python, React, SQL and APIs, then add AI and ML. Six portfolio projects. Training in Kondapur, Hyderabad, or online. Book a free demo class.',
    h1: 'Python Full Stack Development Course with AI & ML in Hyderabad',
    sub: 'Build complete web applications with Python, React and SQL, then add machine learning and generative AI features. Learn by building a portfolio of working projects.',
    points: [
      'Frontend, backend and database in one program',
      'AI and ML added to the stack, not taught separately',
      '6 portfolio projects including a deployed capstone',
      MODE_POINT,
    ],
    about: {
      title: 'Why Python full stack with AI',
      text: 'A full stack developer who can also add a prediction model or an AI assistant to an app is more useful to a small team than one who can only build screens. This course teaches the web stack first, then the AI layer on top of it.',
    },
    outcomes: [
      'Build responsive web pages with HTML, CSS, JavaScript and React',
      'Write Python backends with a framework and connect them to a database',
      'Design SQL tables and write queries',
      'Build, test and deploy a full stack application',
      'Train a basic machine learning model and serve it through an API',
      'Add a generative AI feature (chat, summary or search) to a web app',
    ],
    modules: [
      ['Python fundamentals', list('Syntax and data types; Loops and functions; Modules; File handling; Exceptions')],
      ['Advanced Python and OOP', list('Classes and inheritance; Decorators and generators; Virtual environments; Git')],
      ['Frontend basics', list('HTML5 and CSS3; Flexbox and Grid; Bootstrap; JavaScript ES6; DOM and fetch API')],
      ['React.js', list('Components, props and state; Hooks; Routing; Forms; Calling an API')],
      ['Databases', list('SQL basics and joins; MySQL or PostgreSQL; Schema design; ORM basics')],
      ['Python backend', list('A Python web framework; REST APIs; Authentication; Validation')],
      ['AI and ML fundamentals', list('What ML is; Supervised and unsupervised learning; Model evaluation')],
      ['Python for data and ML', list('NumPy and Pandas; Matplotlib; scikit-learn; A prediction model end to end')],
      ['Generative AI in apps', list('LLM API calls; Prompts; Simple RAG over documents; Adding a chat feature')],
      ['Testing, deployment and capstone', list('Testing; Docker basics; Cloud deployment; Final project and review')],
    ],
    tools: ['Python', 'HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'MySQL or PostgreSQL', 'Git and GitHub', 'NumPy', 'Pandas', 'scikit-learn', 'LLM API'],
    projects: [
      ['Personal portfolio website', 'A responsive site that presents you and your work.', 'HTML, CSS, JavaScript'],
      ['Management system with login', 'Keeps student or employee records behind a login.', 'Python, SQL, forms'],
      ['Full stack web app', 'A complete app with authentication and an admin page.', 'React, REST APIs, database'],
      ['Data analysis report', 'Cleans a dataset and presents what it shows.', 'Pandas, Matplotlib'],
      ['ML prediction web app', 'Predicts a price or customer churn from a web form.', 'scikit-learn, API'],
      ['Capstone', 'An AI-integrated web app, deployed and presented.', 'Full stack, LLM API, deployment'],
    ],
    audience: ['Graduates and final-year students in any stream who want a developer career', 'Freshers starting out in programming', 'Working professionals moving into software'],
    prerequisites: ['Basic computer skills', 'Logical thinking'],
    roles: ['Python Developer', 'Full Stack Developer', 'Web Developer', 'Junior Software Engineer', 'Junior AI Application Developer'],
    facts: { ...emptyFacts },
    faq: [
      { q: 'Do I need coding knowledge to join?', a: 'The syllabus starts with Python fundamentals. Tell us your background and our team will advise you before you join.' },
      { q: 'Which backend framework is taught?', a: null, fact: 'framework' },
      { q: 'Will I learn React?', a: 'Yes, React is Module 4.' },
      { q: 'Is AI and ML a separate course?', a: 'No. It is part of this program, in Modules 7 to 9.' },
      { q: 'What projects will I build?', a: 'Six projects, ending with a deployed capstone.' },
      MODE_FAQ,
      { q: 'How is this different from the Generative AI course?', a: 'This course builds web apps and adds AI features. The Generative AI course goes deeper on LLMs, RAG, LangGraph and MCP.' },
      DEMO_FAQ,
    ],
    pending: [...COMMON_PENDING, 'Backend framework: Django, Flask or FastAPI', 'Does it start from zero? (no prerequisites, "Beginner friendly" tag)'],
  },
  {
    key: 'genai',
    slug: 'generative-agentic-ai',
    courseSlug: 'generative-ai-agentic-ai',
    name: 'Generative AI & Agentic AI',
    card: {
      tag: 'Hands-on AI',
      summary: 'LLMs, prompt design, RAG, LangChain, LangGraph and MCP. Build assistants and AI agents.',
      button: 'View Generative AI Course',
    },
    seoTitle: 'Generative AI & Agentic AI Course in Hyderabad | CodeBoomz',
    seoDescription: 'Learn LLMs, prompt design, RAG, LangChain, LangGraph and MCP through 7 practical projects. Training in Kondapur, Hyderabad, or online. Book a free demo.',
    h1: 'Generative AI & Agentic AI Course in Hyderabad',
    sub: 'Go beyond prompts. Learn to build AI assistants that read your documents, use tools and complete multi-step tasks, with LangChain, LangGraph and MCP.',
    points: [
      'LLMs, RAG, AI agents and multi-agent workflows',
      '7 hands-on projects including an MCP tool integration',
      'Evaluation, safety and deployment covered, not just demos',
      MODE_POINT,
    ],
    about: {
      title: 'Generative AI versus Agentic AI',
      text: 'Generative AI creates content: text, code, summaries, answers. Agentic AI goes further. The system plans a task, picks tools, calls external apps and carries the task through several steps. This program teaches both, in that order.',
    },
    outcomes: [
      'Explain how LLMs work, and where they fail',
      'Write prompts that return structured, checkable output',
      'Build a RAG chatbot that answers from your own documents',
      'Build an agent with LangGraph that uses tools and waits for human approval',
      'Connect tools to an AI app through MCP',
      'Test AI output, add guardrails and deploy the app',
    ],
    modules: [
      ['AI and Generative AI foundations', list('AI, ML and deep learning overview; Foundation models and transformers; Tokens and context window; Model limits')],
      ['Prompt engineering', list('Zero-shot and few-shot; Roles and templates; Structured JSON output; Testing and improving prompts')],
      ['Working with LLM APIs', list('API basics; Keys and parameters; Leading LLM APIs; Function calling')],
      ['Embeddings and vector databases', list('Embeddings; Similarity search; Vector database indexing; Metadata filters')],
      ['Retrieval-Augmented Generation', list('Ingestion and chunking; Retrieval and hybrid search; Answers with sources; Evaluating answers')],
      ['LangChain', list('Components and chains; Retrievers and tools; Memory; Document processing')],
      ['Introduction to Agentic AI', list('Agents versus chatbots; Planning and task breakdown; Tool calling; Execution loops')],
      ['LangGraph and agent workflows', list('Nodes and edges; State and conditional routing; Checkpoints; Human-in-the-loop')],
      ['Multi-agent systems and MCP', list('Supervisor and worker agents; Sequential and hierarchical flows; MCP clients and servers; MCP tools and resources')],
      ['Evaluation, safety and responsible AI', list('Spotting hallucinations; Evaluating RAG and agents; Guardrails; Privacy and security; Monitoring')],
      ['Deployment and production', list('FastAPI; Docker basics; Cloud deployment; API security; Logging and cost control')],
      ['Capstone', list('Plan, build, test, deploy and present one AI application with LLMs and external tools')],
    ],
    tools: ['Python', 'LLM APIs', 'LangChain', 'LangGraph', 'MCP', 'Vector database', 'FastAPI', 'Docker', 'Git'],
    projects: [
      ['AI content generation assistant', 'Writes drafts to a set format and tone.', 'Prompt design, LLM APIs'],
      ['Document-based RAG chatbot', 'Answers questions from your own documents.', 'Embeddings, vector search, RAG'],
      ['AI research assistant', 'Collects and summarises information on a topic.', 'LangChain, tools'],
      ['Customer support AI agent', 'Handles customer questions and uses tools when needed.', 'Agents, RAG'],
      ['AI agent connected to external APIs', 'Calls outside services to finish a task.', 'Tool calling, APIs'],
      ['Multi-agent research and task automation', 'Several agents share out and complete one job.', 'LangGraph, multi-agent flows'],
      ['MCP-based tool integration app', 'Gives an AI app access to tools through MCP.', 'MCP clients and servers'],
    ],
    audience: ['Python developers and software engineers moving into AI', 'CS and IT graduates and final-year students', 'Working professionals who want to automate work with AI agents'],
    prerequisites: ['Basic Python and programming', 'Comfort with APIs helps'],
    roles: ['Generative AI Developer', 'AI Application Developer', 'AI Agent Developer', 'LLM Application Developer', 'AI Automation Developer', 'Junior AI Engineer'],
    facts: { ...emptyFacts },
    faq: [
      { q: 'What is Generative AI?', a: 'AI that creates content such as text, images and code from patterns it has learned.' },
      { q: 'What is Agentic AI?', a: 'AI systems that plan a task, use tools and complete several steps with some independence.' },
      { q: 'Do I need Python?', a: 'Basic Python is recommended for the technical modules.' },
      { q: 'Will I learn LangChain and LangGraph?', a: 'Yes, both are in the syllabus.' },
      { q: 'Will I build AI agents?', a: 'Yes. Agents, tool use, multi-agent flows and MCP are core parts of the course.' },
      { q: 'Is this one course or two?', a: 'One program covering both.' },
      { q: 'How is this different from the FDE course?', a: 'This course is about building with LLMs and agents. The FDE course adds APIs, databases, deployment and customer delivery as a full engineering path.' },
      DEMO_FAQ,
    ],
    pending: [...COMMON_PENDING, 'One program or two', 'LLM APIs: OpenAI, Claude or Gemini', 'Vector database: ChromaDB or FAISS', 'Python foundation track for beginners'],
  },
];

export const landingPath = (c) => `/lp/${c.slug}`;
export const syllabusPdf = (c) => `/syllabus/codeboomz-${c.slug}-syllabus.pdf`;
/** Landing page content for an address, or null for every other page. */
export const landingForPath = (path) => LANDING.find((c) => landingPath(c) === path.replace(/(.)\/$/, '$1')) || null;

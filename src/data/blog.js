// Blog articles. Each article: slug, title, description (meta, ~150 chars),
// excerpt, category, date (YYYY-MM-DD), readMins, cover (illustration style
// for BlogCover), related course, and sections of headings, paragraphs and lists.

export const BLOG_AUTHOR = 'CodeBoomz Team';

export const POSTS = [
  {
    slug: 'what-is-a-forward-deployed-engineer',
    title: 'What Is a Forward Deployed Engineer? Role, Skills and Career Path',
    description: 'A plain-language guide to the Forward Deployed Engineer role: what FDEs do every day, the skills they need and how to become one in India.',
    excerpt: 'Half software engineer, half consultant. Here is what a Forward Deployed Engineer actually does, why companies are hiring them, and how you can become one.',
    category: 'Careers',
    date: '2026-12-16',
    readMins: 7,
    cover: 'role',
    course: 'forward-deployed-engineer',
    sections: [
      {
        p: [
          'Most companies have now tried AI. They have run a chatbot pilot, tested a document summariser or built a demo that impressed the leadership team. Far fewer have that AI running reliably inside their real business, connected to their own data and used by their own staff every day.',
          'The gap between "it works in a demo" and "it works in production" is where the Forward Deployed Engineer (FDE) lives.',
        ],
      },
      {
        h: 'The role in one sentence',
        p: [
          'A Forward Deployed Engineer works directly with a customer to understand a real business problem, then designs, builds, integrates and deploys a technical solution inside that customer’s systems.',
          'The term became well known through data and AI platform companies that sent engineers to sit "forward" with their clients instead of staying back at headquarters. Today AI product companies, IT services firms and large enterprises all use the title, or similar ones such as Solutions Engineer, Applied AI Engineer or Customer Engineer.',
        ],
      },
      {
        h: 'What an FDE does day to day',
        p: ['No two weeks look the same, but the work usually moves through the same loop:'],
        figure: { caption: 'The FDE working loop. Feedback from support starts the next round of discovery.', steps: [['Discover', 'Meet the users'], ['Design', 'Pick the approach'], ['Build', 'Code and connect'], ['Test', 'Measure answers'], ['Deploy', 'Ship and support']] },
        list: [
          'Discover: meet the customer’s teams, understand how work is done today and where it is slow, costly or error-prone.',
          'Design: choose the right approach, such as a retrieval system over company documents, an agent that calls internal tools, or a simple automation that needs no AI at all.',
          'Build and integrate: write the code, connect APIs and databases, and handle messy real-world data.',
          'Test and evaluate: measure whether the AI gives correct, safe answers before real users depend on it.',
          'Deploy and support: package the solution, ship it to the cloud, monitor it and keep improving it with the customer.',
        ],
      },
      {
        h: 'Why companies need FDEs now',
        p: [
          'AI models have become easy to call, but making them useful inside a specific business is still hard. Every company has different data, different systems and different rules. Someone has to bridge the platform and the customer, and that person needs both engineering depth and the ability to talk to business teams.',
          'Demand in India is rising fast. Indeed data reported by PTI in October 2026 showed Forward Deployed Engineer job postings in India grew about 19 times in a year, with openings in Hyderabad, Bengaluru, Chennai, Delhi and Mumbai.',
        ],
      },
      {
        h: 'Skills an FDE needs',
        list: [
          'Python, plus enough SQL to explore and clean data.',
          'APIs: calling them, building small ones and handling authentication and errors.',
          'LLM application patterns: prompting, structured outputs, retrieval-augmented generation (RAG) and tool-calling agents.',
          'Evaluation: testing AI output for accuracy and safety instead of trusting it.',
          'Deployment basics: Git, Docker, a cloud platform and simple monitoring.',
          'Communication: asking good questions, explaining trade-offs and writing clear updates for non-technical people.',
        ],
      },
      {
        h: 'Is the FDE role right for you?',
        p: [
          'You will enjoy this role if you like solving real problems more than polishing one codebase for years, you are comfortable with some ambiguity, and you do not mind talking to customers. Fresh graduates with solid Python, working developers who want to move into AI, and support or QA engineers with strong problem-solving skills are all good starting points.',
          'Not sure where you stand today? Take our free 3-minute FDE Readiness Check. It scores you across Python, APIs, AI, deployment and client skills, and shows what to learn next.',
        ],
      },
      {
        h: 'How to become a Forward Deployed Engineer',
        list: [
          'Get comfortable with Python and SQL on real datasets.',
          'Build and call APIs, and connect two systems together.',
          'Build one LLM app end to end: a RAG system over a set of documents.',
          'Add an agent that calls a tool or an API, with error handling.',
          'Deploy it with Docker to the cloud and add basic monitoring.',
          'Write up each project the way you would explain it to a client: problem, approach, result.',
        ],
        p: ['Our Forward Deployed Engineer course follows exactly this path with live classes, mentors and client-style projects, online or in our Kondapur, Hyderabad classroom.'],
      },
    ],
  },
  {
    slug: 'fde-vs-solutions-engineer-vs-software-engineer',
    title: 'FDE vs Solutions Engineer vs Software Engineer: What Is the Difference?',
    description: 'Forward Deployed Engineer, Solutions Engineer and Software Engineer compared: daily work, skills, who they work with and which suits you.',
    excerpt: 'Three titles that sound alike but describe different jobs. A side-by-side look at what each role does and how to pick the one that suits you.',
    category: 'Careers',
    date: '2026-12-16',
    readMins: 6,
    cover: 'compare',
    course: 'forward-deployed-engineer',
    sections: [
      {
        p: [
          'Job portals are full of engineering titles that overlap. Three that confuse students most are Forward Deployed Engineer, Solutions Engineer and Software Engineer. They all write or work with code, but they spend their days very differently.',
        ],
      },
      {
        h: 'Software Engineer: builds the product',
        p: [
          'A Software Engineer builds and maintains a product or internal system. Most of the day goes into writing code, reviewing pull requests, fixing bugs and improving performance. Their main audience is their own team and product manager.',
        ],
        list: [
          'Focus: depth in one codebase and long-term quality.',
          'Works with: other engineers, product managers, designers.',
          'Success looks like: reliable features shipped on time.',
        ],
      },
      {
        h: 'Solutions Engineer: shows how the product fits',
        p: [
          'A Solutions Engineer (sometimes called a Pre-sales or Sales Engineer) works alongside the sales team. They understand a prospect’s needs, run technical demos, answer architecture questions and build small proofs of concept to show that the product can solve the customer’s problem.',
        ],
        list: [
          'Focus: technical credibility during the buying decision.',
          'Works with: sales, customers’ technical teams.',
          'Success looks like: deals won and customers confident in the fit.',
        ],
      },
      {
        h: 'Forward Deployed Engineer: makes it work in production',
        p: [
          'A Forward Deployed Engineer usually comes in when the customer has decided to move ahead and needs the solution actually built and running inside their environment. FDEs write production code, integrate with the customer’s data and systems, deploy, and stay until it delivers results.',
        ],
        list: [
          'Focus: real outcomes for one customer at a time.',
          'Works with: the customer’s business and IT teams, plus their own product team.',
          'Success looks like: a working solution the customer depends on.',
        ],
      },
      {
        h: 'Side by side',
        table: {
          head: ['', 'Software Engineer', 'Solutions Engineer', 'Forward Deployed Engineer'],
          rows: [
            ['Main work', 'Build the product', 'Demos and proofs of concept', 'Build and deploy for a customer'],
            ['Coding depth', 'High', 'Medium', 'High'],
            ['Customer contact', 'Low', 'High', 'High'],
            ['Typical stage', 'Ongoing product', 'Before purchase', 'After purchase'],
          ],
        },
      },
      {
        h: 'Which one should you choose?',
        list: [
          'Choose Software Engineering if you love deep technical work and want to own a product area for a long time.',
          'Choose Solutions Engineering if you enjoy presenting, explaining and working closely with sales.',
          'Choose Forward Deployed Engineering if you want both: real engineering plus direct impact on a customer’s business, especially with AI.',
        ],
        p: ['The good news: the skills overlap. Strong Python, APIs and cloud basics help in all three, so you can start learning now and decide as you go.'],
      },
    ],
  },
  {
    slug: 'forward-deployed-engineer-roadmap-for-freshers',
    title: 'Forward Deployed Engineer Roadmap for Freshers: Skills in the Right Order',
    description: 'A step-by-step FDE roadmap for freshers: what to learn first, what to build at each stage and how to show employers you are ready.',
    excerpt: 'Learning everything at once is the fastest way to stall. This roadmap puts FDE skills in a sensible order, with a project to build at every stage.',
    category: 'Roadmaps',
    date: '2026-12-16',
    readMins: 8,
    cover: 'roadmap',
    course: 'forward-deployed-engineer',
    sections: [
      {
        p: [
          'Freshers often try to learn Python, machine learning, LangChain, Kubernetes and cloud certifications in the same month, and end up confident in none of them. A Forward Deployed Engineer needs breadth, but breadth is built one layer at a time.',
          'Here is the order we recommend, with a small project at each stage so you have proof of every skill.',
        ],
      },
      {
        h: 'Stage 1: Python and problem solving',
        p: ['Everything else sits on Python. Aim for clean, readable code, not clever one-liners.'],
        list: [
          'Data types, functions, classes, files and error handling.',
          'Working with libraries such as requests and pandas.',
          'Project: a script that reads a messy CSV, cleans it and writes a summary report.',
        ],
      },
      {
        h: 'Stage 2: SQL and real data',
        list: [
          'SELECT, JOIN, GROUP BY, and window functions.',
          'Cleaning duplicates, missing values and inconsistent formats.',
          'Project: load a public dataset into PostgreSQL and answer ten business questions with SQL.',
        ],
      },
      {
        h: 'Stage 3: APIs and integration',
        list: [
          'HTTP, JSON, status codes and authentication.',
          'Building a small API with FastAPI.',
          'Project: an API that pulls data from one public API and stores it in your database.',
        ],
      },
      {
        h: 'Stage 4: LLM applications',
        list: [
          'Calling an LLM API, prompting and structured (JSON) outputs.',
          'Embeddings, vector search and retrieval-augmented generation (RAG).',
          'Project: a question-answering app over a folder of PDFs, with sources shown for every answer.',
        ],
        figure: { caption: 'How a retrieval-augmented generation (RAG) app answers a question.', steps: [['Question', 'User asks'], ['Search', 'Find matching text'], ['Context', 'Add it to the prompt'], ['Model', 'Writes the answer'], ['Answer', 'Shown with sources']] },
      },
      {
        h: 'Stage 5: Agents and evaluation',
        list: [
          'Tool calling: letting the model call your functions and APIs.',
          'Guardrails, retries and handling wrong answers.',
          'Building a small test set and scoring your app’s answers.',
          'Project: an agent that answers support questions and creates a ticket through an API when it cannot.',
        ],
      },
      {
        h: 'Stage 6: Deployment',
        list: [
          'Git and GitHub workflow, Docker, environment variables and secrets.',
          'Deploying to a cloud service and adding logs and basic monitoring.',
          'Project: deploy your Stage 5 agent with a public URL and a short demo video.',
        ],
      },
      {
        h: 'Stage 7: The client mindset',
        p: [
          'What separates an FDE from a pure developer is how they work with people. Practise writing a one-page problem statement before you code, agree on how success will be measured, and write a short handover note after you finish.',
        ],
      },
      {
        h: 'How long does it take?',
        p: [
          'With 10 or more focused hours a week, most freshers with basic Python can work through these stages in a few months. Mentors, deadlines and code reviews make a big difference to speed, which is why our Forward Deployed Engineer course follows this same order with live classes and project reviews.',
          'Want to know which stage you are at? Take the free FDE Readiness Check.',
        ],
      },
    ],
  },
  {
    slug: 'forward-deployed-engineer-interview-questions',
    title: 'Forward Deployed Engineer Interview Questions (and How to Answer Them)',
    description: 'Common Forward Deployed Engineer interview questions across coding, AI, system design and client scenarios, with tips on what interviewers look for.',
    excerpt: 'FDE interviews test coding, AI knowledge and how you handle a confused customer. Here are the questions to prepare for and what a good answer covers.',
    category: 'Interviews',
    date: '2026-12-16',
    readMins: 7,
    cover: 'interview',
    course: 'forward-deployed-engineer',
    sections: [
      {
        p: [
          'Forward Deployed Engineer interviews usually have more rounds than a typical developer interview, because the role mixes engineering with customer work. Expect a coding round, an AI or system design round and at least one scenario round where you play the engineer in front of a client.',
        ],
      },
      {
        h: 'Coding and data questions',
        list: [
          'Write a function to merge two lists of customer records and remove duplicates by email.',
          'Given a CSV with inconsistent date formats, clean it and report the totals per month.',
          'Write a SQL query to find each customer’s most recent order.',
          'How would you handle an API that sometimes times out?',
        ],
        p: ['Interviewers care about clear code, edge cases and how you test, not just a working answer. Talk through your thinking as you go.'],
      },
      {
        h: 'AI and LLM questions',
        list: [
          'Explain retrieval-augmented generation (RAG) to a non-technical manager.',
          'When would you use RAG instead of fine-tuning a model?',
          'How do you stop an AI assistant from making up answers?',
          'How would you measure whether a chatbot’s answers are good enough to launch?',
          'What is tool calling, and what can go wrong with it?',
        ],
        p: ['A strong answer mentions trade-offs: cost, speed, accuracy, data privacy and how you would test it.'],
      },
      {
        h: 'System design questions',
        list: [
          'Design an assistant that answers HR policy questions for a 5,000-person company.',
          'Design a pipeline that reads incoming invoices and enters them into an accounting system.',
          'How would you deploy and monitor an AI service so the customer knows when it breaks?',
        ],
        p: ['Start with the user and the data, then the architecture. Cover security, logging and what happens when the AI is unsure.'],
      },
      {
        h: 'Client scenario questions',
        figure: { caption: 'A simple structure for any client scenario answer.', steps: [['Ask', 'Clarify the problem'], ['Agree', 'Define success'], ['Propose', 'Options and trade-offs'], ['Communicate', 'Next steps, honestly']] },
        list: [
          'The customer says "our support is slow, add AI". What do you ask first?',
          'Your demo worked last week but fails on the customer’s real data. What do you do?',
          'The customer wants a feature that you think is a bad idea. How do you handle it?',
          'How would you explain a delay to a non-technical stakeholder?',
        ],
        p: ['Here interviewers look for calm, structured thinking: ask questions before building, agree on success measures, communicate early and be honest about limits.'],
      },
      {
        h: 'How to prepare',
        list: [
          'Build two or three end-to-end projects you can explain in depth.',
          'Practise explaining each project in two minutes: problem, approach, result.',
          'Do mock interviews, including role-play with someone acting as the customer.',
          'Read the company’s product and think about how their customers would use it.',
        ],
        p: ['Our Forward Deployed Engineer course includes mock interviews and client role-plays, so the scenario round feels familiar on the day.'],
      },
    ],
  },
  {
    slug: 'best-forward-deployed-engineer-projects-for-portfolio',
    title: '7 Forward Deployed Engineer Projects to Build for Your Portfolio',
    description: 'Seven practical FDE portfolio projects, from RAG apps to deployed AI agents, with what each one proves to employers and how to present it.',
    excerpt: 'Recruiters remember projects that look like real client work. Here are seven FDE portfolio projects, what each proves, and how to present them.',
    category: 'Projects',
    date: '2026-12-16',
    readMins: 6,
    cover: 'projects',
    course: 'forward-deployed-engineer',
    sections: [
      {
        p: [
          'For a Forward Deployed Engineer, a portfolio is not a list of tutorials. The strongest projects look like work you could have done for a real customer: a clear business problem, messy data, a working solution and a short explanation of the result.',
        ],
      },
      {
        h: '1. Document question-answering assistant (RAG)',
        p: ['Load a set of PDFs, such as a company policy handbook, and build an assistant that answers questions with links to the exact source. Proves: retrieval, chunking, prompting and showing sources.'],
      },
      {
        h: '2. Customer support agent with tool calling',
        p: ['An agent that answers common questions and, when needed, looks up an order or creates a ticket through an API. Proves: agents, API integration and safe fallbacks.'],
      },
      {
        h: '3. Invoice or form data extractor',
        p: ['Turn scanned invoices or forms into clean, structured records in a database, with a review screen for low-confidence fields. Proves: structured outputs, validation and human-in-the-loop design.'],
      },
      {
        h: '4. Sales call or meeting summariser',
        p: ['Take transcripts and produce summaries, action items and CRM-ready notes. Proves: prompt design for consistent formats and handling long inputs.'],
      },
      {
        h: '5. Natural-language reporting over a database',
        p: ['Let a manager ask "what were sales by region last month?" and get a safe, read-only SQL answer with a chart. Proves: SQL, guardrails and data security thinking.'],
      },
      {
        h: '6. AI evaluation dashboard',
        p: ['Build a test set for one of your apps and a simple dashboard that scores accuracy over time. Proves: you measure quality instead of trusting the model, a skill many candidates skip.'],
      },
      {
        h: '7. Deployed, monitored AI service',
        p: ['Take any project above, containerise it with Docker, deploy it with a public URL and add logs and alerts. Proves: you can ship, not just prototype.'],
      },
      {
        h: 'How to present each project',
        list: [
          'A one-paragraph problem statement written for a business reader.',
          'A simple architecture diagram.',
          'A 60-second demo video.',
          'What you measured and what you would improve next.',
          'Clean code on GitHub with a clear README.',
        ],
        p: ['In our Forward Deployed Engineer course, you build client-style projects like these with mentor reviews, so your portfolio is ready when you start applying.'],
      },
    ],
  },
  {
    slug: 'java-full-stack-vs-forward-deployed-engineer',
    title: 'Java Full Stack vs Forward Deployed Engineer: Which Should You Learn?',
    description: 'Java Full Stack or Forward Deployed Engineer? Compare the work, skills, learning curve and who each path suits, to choose your next course.',
    excerpt: 'Two strong career paths with very different days. Compare what you learn, what the work looks like and which suits your background.',
    category: 'Careers',
    date: '2026-12-16',
    readMins: 5,
    cover: 'versus',
    course: 'java-full-stack-ai-cloud',
    sections: [
      {
        p: [
          'Students often ask us whether to join Java Full Stack or the Forward Deployed Engineer course. Both lead to good engineering careers. The right choice depends on where you are starting from and what kind of work you enjoy.',
        ],
      },
      {
        h: 'What you learn in Java Full Stack',
        list: [
          'Core Java and object-oriented programming.',
          'Databases and SQL with JPA and Hibernate.',
          'Spring Boot and microservices for the backend.',
          'React for the frontend.',
          'Docker, CI/CD and cloud deployment, with AI features added to apps.',
        ],
        p: ['You come out able to build complete web applications, the backbone of most company software.'],
      },
      {
        h: 'What you learn as a Forward Deployed Engineer',
        list: [
          'Python, SQL and API integration.',
          'LLM apps: RAG, agents and evaluation.',
          'Deployment and monitoring of AI services.',
          'Working with customers: discovery, scoping and communication.',
        ],
        p: ['You come out able to take AI from a demo to a working solution inside a business.'],
      },
      {
        h: 'Which suits you?',
        table: {
          head: ['', 'Java Full Stack', 'Forward Deployed Engineer'],
          rows: [
            ['Best starting point', 'New to coding, or knows basics', 'Comfortable with basic Python'],
            ['Main language', 'Java (plus JavaScript)', 'Python'],
            ['Typical work', 'Build and maintain applications', 'Build and deploy AI for customers'],
            ['Customer contact', 'Low to medium', 'High'],
          ],
        },
      },
      {
        h: 'Our advice',
        list: [
          'If you are new to programming, Java Full Stack gives you strong foundations and a wide range of job openings.',
          'If you already code in Python and want to work on AI with real customers, go for Forward Deployed Engineer.',
          'If you are in between, take the free FDE Readiness Check or book a free demo class and talk to a counsellor.',
        ],
      },
    ],
  },
];

export const BLOG_CATEGORIES = [...new Set(POSTS.map((p) => p.category))];

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug) || null;
}

export function formatPostDate(iso) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

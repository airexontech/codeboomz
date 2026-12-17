// Content for the Forward Deployed Engineer (FDE) flagship page, the homepage
// FDE band and the FDE Readiness Check.

export const FDE_SLUG = 'forward-deployed-engineer';
export const FDE_PATH = `/courses/${FDE_SLUG}`;
export const FDE_COURSE_TITLE = 'Forward Deployed AI Engineer';

/**
 * Batch facts. Anything left as null is hidden on the site, so no made-up
 * number ever goes live. Fill these in when they are confirmed, e.g.
 *   fee: '₹60,000', emi: '₹5,000/month', duration: '16 weeks',
 *   nextBatch: '2027-01-19' (YYYY-MM-DD; the strip hides itself after this date)
 */
export const FDE_BATCH = {
  fee: null,
  emi: null,
  duration: null,
  nextBatch: null,
  mode: 'Live online + Classroom in Kondapur',
};

export function upcomingBatchLabel() {
  if (!FDE_BATCH.nextBatch) return null;
  const date = new Date(`${FDE_BATCH.nextBatch}T23:59:59+05:30`);
  if (Number.isNaN(date.getTime()) || date < new Date()) return null;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

export const FDE_DEMAND = {
  stat: '19x',
  label: 'growth in Forward Deployed Engineer job postings in India in one year',
  source: 'Indeed data reported by PTI, Oct 2026',
};

export const FDE_ROLE_SIDES = {
  customer: ['Business teams', 'Messy real data', 'Legacy systems', 'Unclear problems'],
  platform: ['LLMs and agents', 'RAG and vector search', 'APIs and tools', 'Cloud and monitoring'],
  fde: ['Understands the problem', 'Builds the AI solution', 'Ships it to production'],
};

export const FDE_AUDIENCE = [
  {
    title: 'Fresh graduates',
    text: 'B.Tech, BCA, MCA or B.Sc graduates who know basic Python and want an AI engineering role.',
  },
  {
    title: 'Working developers',
    text: 'Java, Python or web developers who want to build and ship AI features at work.',
  },
  {
    title: 'Support, QA and data people',
    text: 'Support, testing and analyst roles moving into hands-on AI roles that also talk to customers.',
  },
];

export const FDE_PREREQS =
  'Basic Python (variables, loops, functions) and comfort with a laptop and the command line. We help you close small gaps in the first weeks.';

export const FDE_CAREERS = [
  'Forward Deployed Engineer',
  'Applied AI Engineer',
  'Solutions Engineer',
  'Implementation Engineer',
  'AI Integration Developer',
  'Customer Engineer',
];

export const FDE_INDUSTRIES = ['SaaS and AI product companies', 'IT services and consulting', 'Banking and fintech', 'Healthcare', 'Retail and e-commerce', 'Logistics'];

export const FDE_FAQ = [
  {
    q: 'What does a Forward Deployed Engineer do?',
    a: 'A Forward Deployed Engineer works directly with a customer to understand their problem, then builds, integrates and deploys an AI solution inside their systems. It is half software engineer and half consultant.',
  },
  {
    q: 'Do I need AI experience to join?',
    a: 'No. You need basic Python. The course takes you from Python and APIs to LLM apps, RAG, agents and deployment step by step.',
  },
  {
    q: 'Is the course online or in a classroom?',
    a: 'Both. You can join live online classes from anywhere, or attend in person at our Kondapur, Hyderabad classroom.',
  },
  {
    q: 'What will I build during the course?',
    a: 'Real, client-style projects such as a customer support agent connected to a CRM, a document question-answering system using RAG, and a multi-agent workflow deployed to the cloud.',
  },
  {
    q: 'What is the fee and when does the next batch start?',
    a: 'Our counsellor shares the current fee, EMI options and the next batch date on your free demo call. Book a demo and we will call you back.',
  },
  {
    q: 'Will I get a certificate?',
    a: 'Yes. You receive a CodeBoomz course completion certificate after finishing the course and its projects.',
  },
  {
    q: 'Do you help with jobs after the course?',
    a: 'Yes. We help with your resume, LinkedIn profile, project portfolio and mock interviews, and share relevant openings with you.',
  },
  {
    q: 'Can I attend a class before I join?',
    a: 'Yes. Book a free demo class and see how we teach before you decide.',
  },
];

/* ------------------------------------------------------------------------ */
/* FDE Readiness Check                                                       */
/* ------------------------------------------------------------------------ */

// Each answer scores 0-3. Twelve questions, max 36.
export const READINESS_AREAS = {
  python: 'Python and coding',
  apis: 'APIs and data',
  ai: 'LLMs and AI apps',
  deploy: 'Deployment and cloud',
  client: 'Working with clients',
};

export const READINESS_QUESTIONS = [
  {
    area: 'python',
    q: 'How comfortable are you writing Python?',
    options: [
      ['I have not written Python yet', 0],
      ['I know the basics: loops, functions, lists', 1],
      ['I write small scripts and use libraries like requests or pandas', 2],
      ['I build projects with classes, packages and tests', 3],
    ],
  },
  {
    area: 'python',
    q: 'A script fails with a long error message. What do you usually do?',
    options: [
      ['I am not sure where to start', 0],
      ['I copy the error into Google or ChatGPT', 1],
      ['I read the traceback and find the failing line', 2],
      ['I reproduce it, add logging or a debugger and fix the cause', 3],
    ],
  },
  {
    area: 'apis',
    q: 'Have you worked with REST APIs?',
    options: [
      ['Not yet', 0],
      ['I know what an API is', 1],
      ['I have called APIs from code and handled JSON', 2],
      ['I have built my own API (FastAPI, Flask, Spring or Express)', 3],
    ],
  },
  {
    area: 'apis',
    q: 'How comfortable are you with SQL and data?',
    options: [
      ['I have not used SQL', 0],
      ['Simple SELECT queries', 1],
      ['JOINs, GROUP BY and cleaning messy data', 2],
      ['I design tables and move data between systems', 3],
    ],
  },
  {
    area: 'ai',
    q: 'How have you used large language models (LLMs) like GPT or Claude?',
    options: [
      ['Only as a chat app, or not at all', 0],
      ['I write good prompts for my daily work', 1],
      ['I have called an LLM API from code', 2],
      ['I have built an app that uses an LLM in production or a real project', 3],
    ],
  },
  {
    area: 'ai',
    q: 'What does RAG (retrieval-augmented generation) mean to you?',
    options: [
      ['I have not heard of it', 0],
      ['I have heard the term', 1],
      ['I understand embeddings and vector search', 2],
      ['I have built a RAG system and measured its answers', 3],
    ],
  },
  {
    area: 'ai',
    q: 'What about AI agents and tool calling?',
    options: [
      ['New to me', 0],
      ['I have seen demos', 1],
      ['I have built a simple agent that calls a tool or API', 2],
      ['I have built multi-step agents with error handling', 3],
    ],
  },
  {
    area: 'deploy',
    q: 'How do you share your code and projects?',
    options: [
      ['I do not use Git yet', 0],
      ['I upload files to GitHub', 1],
      ['I use branches, pull requests and commits daily', 2],
      ['I also set up CI checks (for example GitHub Actions)', 3],
    ],
  },
  {
    area: 'deploy',
    q: 'Have you deployed an app to the cloud?',
    options: [
      ['Never', 0],
      ['I followed a tutorial once', 1],
      ['I have deployed with Docker or a cloud service', 2],
      ['I deploy and monitor apps on AWS, Azure or GCP', 3],
    ],
  },
  {
    area: 'client',
    q: 'A customer says "make our support faster with AI". What do you do first?',
    options: [
      ['Start building a chatbot straight away', 0],
      ['Search for a ready-made tool', 1],
      ['Ask what is slow today and what data they have', 2],
      ['Map the current process, agree success metrics, then pick an approach', 3],
    ],
  },
  {
    area: 'client',
    q: 'How comfortable are you explaining technical work to non-technical people?',
    options: [
      ['I find it hard', 0],
      ['I can explain with some effort', 1],
      ['I regularly explain my work to my team or manager', 2],
      ['I present to clients or business stakeholders', 3],
    ],
  },
  {
    area: 'client',
    q: 'How much time can you give to learning each week?',
    options: [
      ['Less than 4 hours', 0],
      ['4 to 6 hours', 1],
      ['7 to 10 hours', 2],
      ['More than 10 hours', 3],
    ],
  },
];

export const READINESS_LEVELS = [
  {
    min: 0,
    label: 'Getting started',
    tone: 'start',
    text: 'You are at the start of the path. Build strong Python and API basics first, then move into AI. A foundation track before the FDE course will make you much faster later.',
  },
  {
    min: 13,
    label: 'Good foundation',
    tone: 'mid',
    text: 'You have the basics. The FDE course will take you from coding into LLM apps, RAG, agents and deployment. Focus first on the areas marked as gaps below.',
  },
  {
    min: 25,
    label: 'Ready for FDE',
    tone: 'ready',
    text: 'You are ready for Forward Deployed Engineer training. The course will sharpen your production AI, deployment and client-facing skills with real projects.',
  },
];

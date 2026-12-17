// Trainer profiles for blog author boxes and "Meet the trainers".
//
// HOW TO ADD A REAL TRAINER: copy an entry, set sample: false, fill in the
// real name, role, experience, LinkedIn URL and a photo saved in
// /public/assets/trainers/ (square, about 400x400, .webp).
//
// Entries with sample: true are placeholders. They show ONLY on localhost
// (npm run dev) and are never included on the
// live site, so no invented person is ever published.

const ALL_TRAINERS = [
  {
    id: 'sample-fde',
    sample: true,
    name: 'Trainer name',
    role: 'Lead Trainer, Forward Deployed Engineer',
    experience: 'X+ years building and deploying AI and backend systems',
    bio: 'Short 2-3 line intro: what they have built or shipped, the companies or domains they worked in, and what they teach at CodeBoomz.',
    topics: ['LLM apps', 'RAG', 'AI agents', 'Deployment'],
    photo: '/assets/trainers/sample-1.svg',
    linkedin: null,
  },
  {
    id: 'sample-java',
    sample: true,
    name: 'Trainer name',
    role: 'Senior Trainer, Java Full Stack',
    experience: 'X+ years in enterprise Java and cloud',
    bio: 'Short intro: real projects delivered, technologies used day to day, and the batches they mentor.',
    topics: ['Java', 'Spring Boot', 'React', 'AWS'],
    photo: '/assets/trainers/sample-2.svg',
    linkedin: null,
  },
];

const SHOW_SAMPLES = import.meta.env.DEV;

export const TRAINERS = ALL_TRAINERS.filter((t) => SHOW_SAMPLES || !t.sample);

// Which trainer writes or reviews articles for each course.
const COURSE_TRAINER = {
  'forward-deployed-engineer': 'sample-fde',
  'java-full-stack-ai-cloud': 'sample-java',
};

export function trainerForCourse(slug) {
  const id = COURSE_TRAINER[slug];
  return TRAINERS.find((t) => t.id === id) || null;
}

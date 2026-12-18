// All the text that appears on the landing page lives here,
// so content can be updated without touching any component.

export const stations = [
  { id: 'about', name: 'About' },
  { id: 'coaches', name: 'Domains' },
  { id: 'timetable', name: 'Events' },
  { id: 'crew', name: 'Team' },
  { id: 'enquiry', name: 'FAQ' },
];

export const stats = [
  { value: '1000+', label: 'community members' },
  { value: '20+', label: 'events conducted' },
  { value: '30+', label: 'core team members' },
];

export const journey = [
  { name: 'Board', color: 'var(--g-blue)', text: 'Join as a member. It is free and open to every MSIT student.' },
  { name: 'Learn', color: 'var(--g-red)', text: 'Attend workshops and study jams led by seniors and the core team.' },
  { name: 'Build', color: 'var(--g-yellow)', text: 'Team up on projects, hackathons and open-source events like Hacktoberfest.' },
  { name: 'Lead', color: 'var(--g-green)', text: 'Join a domain team, mentor juniors and run events of your own.' },
];

export const domains = [
  {
    id: 'web', code: 'W1', short: 'WEB', name: 'Web & App Development',
    color: '#4285f4', ink: '#ffffff',
    tagline: 'Websites and apps, from the first HTML tag to a deployed full-stack product.',
    stops: ['HTML, CSS and JavaScript', 'React and Next.js', 'Flutter for mobile', 'APIs, databases and deployment'],
  },
  {
    id: 'cloud', code: 'C2', short: 'CLOUD', name: 'Cloud',
    color: '#ea4335', ink: '#ffffff',
    tagline: 'Run what you build on Google Cloud.',
    stops: ['Cloud fundamentals', 'Docker and containers', 'CI/CD pipelines', 'Google Cloud study jams'],
  },
  {
    id: 'aiml', code: 'A3', short: 'AI/ML', name: 'AI / ML',
    color: '#fbbc04', ink: '#141414',
    tagline: 'Teach machines to see, read and predict.',
    stops: ['Python, NumPy and pandas', 'Machine learning basics', 'Deep learning with TensorFlow', 'Building with the Gemini API'],
  },
  {
    id: 'design', code: 'D4', short: 'DESIGN', name: 'Design',
    color: '#34a853', ink: '#ffffff',
    tagline: 'Make products people enjoy using.',
    stops: ['Figma essentials', 'UI and UX principles', 'Branding and posters', 'Prototyping and user testing'],
  },
  {
    id: 'content', code: 'T5', short: 'CONTENT', name: 'Content',
    color: '#1d3f8f', ink: '#ffffff',
    tagline: "Tell the community's story in words people want to read.",
    stops: ['Technical blogging', 'Social media', 'Event write-ups', 'Newsletters'],
  },
  {
    id: 'management', code: 'M6', short: 'MGMT', name: 'Management',
    color: '#141414', ink: '#ffffff',
    tagline: 'Keep every event on schedule, from idea to final vote of thanks.',
    stops: ['Event planning', 'Outreach and partnerships', 'Logistics', 'Team coordination'],
  },
];

export const events = [
  { date: 'Soon', name: 'Next departure', platform: 'Watch this board', upcoming: true },
  { date: '19 Sep 2025', name: 'GDGC Open Day 2025', platform: 'All coaches' },
  { date: 'Dec 2024', name: 'Tech Winter Break', platform: 'All coaches' },
  { date: '04 Dec 2024', name: 'Workshop: Cloud ft. Web', platform: 'C2 + W1' },
  { date: '2024', name: 'GDGC Guide to Hacktoberfest', platform: 'W1' },
  { date: '26 Sep 2024', name: 'Info Session', platform: 'All coaches' },
];

// Photos from GDGC MSIT's LinkedIn or Instagram. Put the files in public/photos/ and add
// one entry per photo, e.g. { src: './photos/open-day-2025.jpg', caption: 'GDGC Open Day 2025' }.
// The gallery section stays hidden while this list is empty.
export const photos = [{ src: './photos/etcsdp.jpg', caption: 'ETCSDP 2026' },
  { src: './photos/lwc.jpg', caption: 'Learning with Communities 2026' },
  { src: './photos/cloudverse.jpg', caption: 'CloudVerse 2026' },
  { src: './photos/openday.jpg', caption: 'GDGC Open Day 2026' },
  { src: './photos/clusterverse.jpg', caption: 'ClusterVerse 2026' },];

// Taken from public GDG event pages. Update with the current tenure's crew.
export const crew = [
  { name: 'Raunak, Anushka and Saikat', role: 'GDGoC Organizer', color: '#4285f4', ink: '#ffffff' },
  { name: 'Souptika Manna', role: 'Web & App Lead', color: '#ea4335', ink: '#ffffff' },
  { name: 'Supratik Saha', role: 'PR Lead', color: '#34a853', ink: '#ffffff' },
];

export const faqs = [
  {
    q: 'What is GDGC?',
    a: 'Google Developer Groups on Campus (GDGC) are university-based communities for students interested in Google developer technologies. Each chapter runs its own events, from beginner workshops to hackathons.',
  },
  {
    q: 'What does GDGC MSIT do?',
    a: 'We host workshops, info sessions, study jams and hackathon prep across web and app development, cloud, AI/ML, design and more, and we help members build projects together.',
  },
  {
    q: 'Who can be a member of GDGC MSIT?',
    a: 'Any student of MSIT, from any department or year. You do not need prior experience; curiosity is enough.',
  },
  {
    q: 'What are the perks of being in GDGC?',
    a: 'Hands-on learning with peers, mentorship from seniors, early access to events, a network of builders, and the chance to join a domain team and lead events.',
  },
];

export const departments = ['CSE', 'CSE (AI & ML)', 'CSBS', 'IT', 'ECE', 'EE', 'ME', 'CE', 'Other'];

export const years = ['1st year', '2nd year', '3rd year', '4th year'];

export const links = [
  {
    label: 'GDG community page',
    href: 'https://gdg.community.dev/gdg-on-campus-meghnad-saha-institute-of-technology-kolkata-india/',
  },
];

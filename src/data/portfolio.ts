export interface Project {
  id: number;
  name: string;
  epitaph: string;
  description: string;
  technologies: string[];
  link: string;
  github: string;
  deathDate: string;
  cursedLevel: number; // 1-5 skulls
}

export interface Skill {
  name: string;
  icon: string;
  description: string;
  power: number; // percentage
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'Soul Harvester',
    epitaph: 'It collects what you cannot see',
    description: 'A real-time data pipeline that extracts, transforms, and loads millions of records from the digital void. Built to handle the weight of countless data souls flowing through its veins.',
    technologies: ['Python', 'Apache Kafka', 'PostgreSQL', 'Redis'],
    link: '#',
    github: '#',
    deathDate: 'Oct 31, 2024',
    cursedLevel: 5,
  },
  {
    id: 2,
    name: 'The Watcher API',
    epitaph: 'It sees all. It knows all. It never sleeps.',
    description: 'A RESTful authentication system that guards the gates between realms. JWT tokens serve as keys to unlock forbidden endpoints. Rate limiting ensures no mortal overwhelms its power.',
    technologies: ['Node.js', 'Express', 'JWT', 'MongoDB'],
    link: '#',
    github: '#',
    deathDate: 'Sep 13, 2024',
    cursedLevel: 4,
  },
  {
    id: 3,
    name: 'Phantom UI',
    epitaph: 'Beautiful on the surface. Terrifying beneath.',
    description: 'A component library of 50+ haunted UI elements. Each component is possessed with accessibility features and dark theme variants. Animations that feel alive... too alive.',
    technologies: ['React', 'TypeScript', 'Storybook', 'Framer Motion'],
    link: '#',
    github: '#',
    deathDate: 'Aug 6, 2024',
    cursedLevel: 3,
  },
  {
    id: 4,
    name: 'Necro CLI',
    epitaph: 'Resurrects what was meant to stay buried',
    description: 'A command-line tool that breathes life into abandoned codebases. It analyzes the corpse, updates decayed dependencies, and fixes the rot of deprecated code. Some things should stay dead.',
    technologies: ['Go', 'Cobra', 'AST', 'Git'],
    link: '#',
    github: '#',
    deathDate: 'Jul 4, 2024',
    cursedLevel: 5,
  },
];

export const skills: Skill[] = [
  { name: 'React', icon: '⚛️', description: 'Summoning interactive spirits', power: 95 },
  { name: 'TypeScript', icon: '📜', description: 'Ancient scrolls of type safety', power: 90 },
  { name: 'Node.js', icon: '💀', description: 'Backend necromancy', power: 88 },
  { name: 'Python', icon: '🐍', description: 'Serpent sorcery', power: 85 },
  { name: 'AWS', icon: '☁️', description: 'Cloud haunting', power: 80 },
  { name: 'Docker', icon: '📦', description: 'Trapping souls in containers', power: 82 },
];

export const bio = {
  name: 'UNKNOWN',
  title: 'Digital Necromancer',
  tagline: 'I write code that haunts production servers',
  about: `They say I emerged from the depths of Stack Overflow, 
  born from mass of unanswered questions and mass of deprecated documentation. 
  I craft applications that users fear to close, 
  for they might never open again. 
  My commits are atomic. My deployments are... eternal.
  
  Some call me a developer. Others call me a curse.
  But you... you can call me when your code needs resurrection.`,
  email: 'contact@haunted.dev',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  yearsHaunting: 6,
  soulsCollected: 1247, // GitHub contributions
  cursesDeployed: 42, // Projects
};

// Horror game-like story elements
export const storyFragments = [
  "You shouldn't have come here...",
  "The last visitor never left.",
  "Can you hear the servers screaming?",
  "Every bug you fix creates two more.",
  "The code compiles... but at what cost?",
  "404: Your soul was not found.",
  "git commit -m 'final commit' ... it's never final.",
  "The deployment succeeded. The nightmare begins.",
];

export const warnings = [
  "⚠️ WARNING: Viewing this portfolio may cause unexplained bugs in your own projects",
  "⚠️ CAUTION: Side effects include mass refactoring and existential dread",
  "⚠️ NOTICE: No developers were harmed... permanently",
];

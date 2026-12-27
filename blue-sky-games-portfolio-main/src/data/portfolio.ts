import realTrackerImage from '@/assets/realtracker-icon.png';
import dinoRunImage from '@/assets/dinorun-icon.png';
import ghostExamImage from '@/assets/ghostexam-icon.png';
import battleImage from '@/assets/battle-icon.png';
import pingPongImage from '@/assets/pingpong-icon.png';
import machaAiImage from '@/assets/machaai-icon.jpeg';
import schoolExterior from '@/assets/school3d-exterior.png';
import schoolInterior from '@/assets/school3d-interior.png';
import sharkOpen from '@/assets/shark3d-open.png';
import sharkSide from '@/assets/shark3d-side.png';
import Environment from '@/assets/Environment.jpeg';

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  role: string;
  tools: string[];
  image: string;
  gallery: string[];
  summary: string;
  concept: string;
  design: string;
  gameplay: string;
  worldDesign: string;
  development: string;
  challenge: string;
  solution: string;
  learning: string;
  githubUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
};

export const caseStudies: PortfolioProject[] = [
  {
    slug: 'real-tracker',
    title: 'Real Tracker',
    category: 'Open-world driving',
    role: 'Game Designer + Developer',
    tools: ['Unity', 'C#', 'Terrain Tools'],
    image: realTrackerImage,
    gallery: [realTrackerImage],
    summary: 'A driving experience built around exploration, readable roads, and a world that invites the player to keep moving.',
    concept: 'Real Tracker is an open-world car project focused on the feeling of moving freely through an explorable environment.',
    design: 'I shaped the experience around clear routes, environmental landmarks, vehicle readability, and a camera that keeps driving comfortable.',
    gameplay: 'The player drives through the environment, follows routes, explores spaces, and learns the map through movement.',
    worldDesign: 'Roads, terrain, buildings, trees, and smaller scene details create a navigable space with visual points of interest.',
    development: 'I built vehicle controls, camera follow behaviour, player input, terrain, and the surrounding Unity environment.',
    challenge: 'Balancing responsive vehicle movement with a camera that communicates speed without making the world difficult to read.',
    solution: 'I tuned the vehicle and camera together, then tested the environment from the player’s driving perspective.',
    learning: 'The project taught me to treat controls, camera, terrain, and world layout as one connected player experience.',
    githubUrl: 'https://github.com/sarveshcj7/real-tracker',
  },
  {
    slug: 'dino-run',
    title: 'Dino Run',
    category: 'Endless runner',
    role: 'Game Designer + Developer',
    tools: ['Python', 'Pygame'],
    image: dinoRunImage,
    gallery: [dinoRunImage],
    summary: 'A fast endless runner built around jumping, obstacle timing, collectible coins, and increasing pressure.',
    concept: 'Dino Run turns a simple running action into a timing challenge that grows harder as the player continues.',
    design: 'I designed the run around readable hazards, jump timing, coins, enemies, and a difficulty curve that keeps the next obstacle meaningful.',
    gameplay: 'The player runs, jumps over traps, avoids enemies and fireballs, collects coins, and tries to improve their score.',
    worldDesign: 'Platforms and hazards are arranged to create a clear rhythm between anticipation, action, and recovery.',
    development: 'I implemented gravity-based jumping, rectangle collision detection, obstacle spawning, animation cycles, and score tracking.',
    challenge: 'Making hazards more difficult without creating combinations that feel unfair.',
    solution: 'I separated obstacle timing from movement logic and tuned spacing around the player’s jump arc.',
    learning: 'I learned how collision shapes, spawn timing, and difficulty progression directly affect game feel.',
    githubUrl: 'https://github.com/sarveshcj7/dino-run-',
  },
  {
    slug: 'school-3d-model',
    title: 'School 3D Model',
    category: 'Environment design',
    role: '3D Environment Artist + World Builder',
    tools: ['Blender', '3D Modeling'],
    image: schoolExterior,
    gallery: [schoolExterior, schoolInterior],
    summary: 'A detailed multi-storey school environment modeled from exterior architecture through interior corridors.',
    concept: 'The goal was to recreate a recognizable real-world building as a navigable and coherent 3D environment.',
    design: 'I broke the location into repeatable architectural forms, then used proportion and sightlines to keep the large structure readable.',
    gameplay: 'The environment is designed as a foundation for future exploration, atmosphere, and level-based gameplay.',
    worldDesign: 'The model includes the facade, floors, columns, railings, windows, entrances, corridors, and room access points.',
    development: 'I created the structure in Blender, moving from broad building forms to architectural details and interior spaces.',
    challenge: 'Maintaining consistent scale and alignment across repeated exterior and interior elements.',
    solution: 'I used modular forms and repeated measurements so each floor and corridor remained visually consistent.',
    learning: 'I learned how blockout, scale, repetition, and architectural detail work together in environment design.',
    externalUrl: 'https://warboy77.itch.io/school-building',
    externalLabel: 'View 3D Model',
  },
  {
    slug: 'shark-3d-model',
    title: 'Shark 3D Model',
    category: 'Character modeling',
    role: '3D Artist',
    tools: ['Blender', 'Character Modeling'],
    image: sharkOpen,
    gallery: [sharkOpen, sharkSide],
    summary: 'A stylized low-poly shark study focused on silhouette, jaw structure, and readable organic form.',
    concept: 'This character study explores how a small number of forms can still communicate weight, aggression, and species identity.',
    design: 'I emphasized the open jaw, head silhouette, fins, and facial proportions so the model reads clearly from multiple angles.',
    gameplay: 'The model is a visual asset study and a foundation for future character rigging and animation work.',
    worldDesign: 'The shark is intended to fit future underwater environments and character-focused scenes.',
    development: 'I modeled the head and body forms in Blender while practicing low-poly topology and organic shaping.',
    challenge: 'Keeping the silhouette recognizable while working with simplified geometry.',
    solution: 'I prioritized the jaw, snout, fins, and side profile, checking the model from multiple views as I worked.',
    learning: 'I improved my understanding of silhouette, topology, and how character forms read from different camera angles.',
  },
  {
    slug: '3d-environment',
    title: '3D Environment',
    category: '3D Environment Design',
    role: '3D Artist + Environment Designer',
    tools: ['Blender', '3D Modeling', 'Environment Art'],
    image: Environment,
    gallery: [Environment],
    summary: 'A 3D environment created in Blender, focusing on creating a visually appealing and immersive space.',
    concept: 'The project explores lighting, textures, and composition to create an engaging environment.',
    design: 'I focused on the layout, color palette, and visual storytelling to enhance the viewer’s experience.',
    gameplay: 'The environment serves as a backdrop for potential gameplay scenarios and interactive experiences.',
    worldDesign: 'The design incorporates natural elements, architectural features, and atmospheric effects to create depth.',
    development: 'I utilized Blender’s modeling tools to create assets, set up lighting, and render the final scene.',
    challenge: 'Balancing visual complexity with performance and ensuring the environment feels cohesive.',
    solution: 'I optimized asset creation and used efficient texturing techniques to maintain performance while achieving visual fidelity.',
    learning: 'I gained experience in environment design, lighting techniques, and creating immersive 3D spaces.',    
  }
];

export const games = [
  caseStudies[0],
  caseStudies[1],
  {
    title: 'Ghost Exam',
    category: 'Horror puzzle',
    tools: ['Unity', 'C#'],
    image: ghostExamImage,
    summary: 'Solve math questions before the timer ends while tension, atmosphere, and failure pressure build around the player.',
    externalUrl: 'https://warboy77.itch.io/ghost-exam',
    externalLabel: 'Play Game',
  },
].filter(Boolean);

export const experiments = [
  {
    title: 'Macha AI',
    category: 'AI application',
    tools: ['AI', 'Research', 'Web'],
    image: machaAiImage,
    summary: 'An advanced research and intelligent discovery application exploring natural-language interaction.',
    externalUrl: 'https://machaai.lovable.app',
    externalLabel: 'Open App',
  },
  {
    title: 'Python OOP Battle Game',
    category: 'Systems prototype',
    tools: ['Python', 'OOP', 'Pygame'],
    image: battleImage,
    summary: 'A turn-based battle prototype using inherited character classes, strategic combat logic, and a modular game loop.',
    githubUrl: 'https://github.com/sarveshcj7/python-oop-battle-game',
  },
  {
    title: 'Ping Pong Game',
    category: 'Arcade prototype',
    tools: ['Python', 'Pygame'],
    image: pingPongImage,
    summary: 'A Pong study with keyboard controls, angle-based ball bouncing, collision handling, and live score tracking.',
    githubUrl: 'https://github.com/sarveshcj7/ping-pong-game',
  },
];

export const featuredProjects = [caseStudies[0], caseStudies[1], caseStudies[2]];

export const getCaseStudy = (slug: string | undefined) =>
  caseStudies.find((project) => project.slug === slug);
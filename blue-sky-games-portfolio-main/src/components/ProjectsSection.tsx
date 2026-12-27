import {
  ExternalLink,
  Github,
  Play,
  Palette,
  Code2,
  Box,
  Gamepad2,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

import pingpongIcon from '@/assets/pingpong-icon.png';
import dinorunIcon from '@/assets/dinorun-icon.png';
import battleIcon from '@/assets/battle-icon.png';
import realtrackerIcon from '@/assets/realtracker-icon.png';
import machaaiIcon from '@/assets/machaai-icon.jpeg';
import ghostexamIcon from '@/assets/ghostexam-icon.png';
import school3dExterior from '@/assets/school3d-exterior.png';
import shark3dOpen from '@/assets/shark3d-open.png';
import Environment from '@/assets/Environment.jpeg';

// NEW EAGLE IMAGE
import eagleModel from '@/assets/eagle-model.png';

const projects = [
  {
    title: 'Real Tracker',
    category: 'Game Design • Open World',
    description:
      'An open-world driving experience built in Unity. I worked on vehicle systems, camera behavior, terrain, player interaction, and the overall exploration experience.',
    image: realtrackerIcon,
    tags: ['Unity', 'C#', 'Game Design', 'Open World'],
    githubUrl: 'https://github.com/sarveshcj7/real-tracker',
    videoUrl: '',
    featured: true,
    type: 'game',
  },

  {
    title: 'Ghost Exam',
    category: 'Game Design • Horror',
    description:
      'A horror game built around mathematics, time pressure, and atmosphere. I implemented the gameplay systems and designed the experience around the player.',
    image: ghostexamIcon,
    tags: ['Unity', 'C#', 'Game Design', 'Horror'],
    githubUrl: 'https://github.com/sarveshcj7',
    videoUrl: 'https://warboy77.itch.io/ghost-exam',
    featured: true,
    type: 'game',
  },

  {
    title: 'Dino Run',
    category: 'Game Development • 2D',
    description:
      'An endless runner created with Pygame. I implemented jumping, gravity, obstacle spawning, animation, collision systems, and high-score tracking.',
    image: dinorunIcon,
    tags: ['Python', 'Pygame', 'Gameplay'],
    githubUrl: 'https://github.com/sarveshcj7/dino-run-',
    videoUrl: '',
    featured: true,
    type: 'game',
  },

  {
    title: 'School 3D Model',
    category: '3D • Environment',
    description:
      'A detailed recreation of my school in Blender. I focused on architecture, proportions, structures, corridors, windows, railings, and creating a recognizable 3D environment.',
    image: school3dExterior,
    tags: ['Blender', '3D Modeling', 'Environment Art'],
    githubUrl: 'https://github.com/sarveshcj7',
    videoUrl: 'https://warboy77.itch.io/school-building',
    featured: true,
    type: '3d',
  },

  {
    title: 'Eagle 3D Model',
    category: '3D • Character',
    description:
      'A 3D eagle model created in Blender. I focused on shaping the character, building its form, and exploring low-poly 3D modeling techniques.',
    image: shark3dOpen,
    tags: ['Blender', '3D Modeling', 'Character Art'],
    githubUrl: 'https://github.com/sarveshcj7',
    videoUrl: '',
    featured: true,
    type: '3d',
  },


  {
    title: 'Macha AI',
    category: 'AI • Interactive Application',
    description:
      'An AI application exploring intelligent discovery, natural-language interaction, research features, and modern web-based product design.',
    image: machaaiIcon,
    tags: ['AI', 'Web App', 'Product Design'],
    githubUrl: 'https://github.com/sarveshcj7',
    videoUrl: 'https://machaai.lovable.app',
    featured: false,
    type: 'experiment',
  },

  {
    title: 'Python OOP Battle Game',
    category: 'Game Development • Systems',
    description:
      'A turn-based battle prototype created to explore object-oriented programming, character systems, inheritance, combat logic, and modular game structure.',
    image: battleIcon,
    tags: ['Python', 'OOP', 'Pygame', 'Game Systems'],
    githubUrl: 'https://github.com/sarveshcj7/python-oop-battle-game',
    videoUrl: '',
    featured: false,
    type: 'game',
  },

  {
    title: 'Ping Pong Game',
    category: 'Game Development • Arcade',
    description:
      'A classic arcade prototype built with Pygame. I implemented paddle controls, ball movement, bouncing physics, collision behavior, and score tracking.',
    image: pingpongIcon,
    tags: ['Python', 'Pygame', 'Gameplay'],
    githubUrl: 'https://github.com/sarveshcj7/ping-pong-game',
    videoUrl: '',
    featured: false,
    type: 'game',
  },
  {
    title: '3D-Environment',
    category: '3D • Environment',
    description:
      'A 3D environment created in Blender. I focused on creating a visually appealing and immersive space, exploring lighting, textures, and composition.',
    image: Environment,
    tags: ['Blender', '3D Modeling', 'Environment Art'],
    videoUrl:'file:///C:/Users/sarve/Downloads/WhatsApp%20Video%202026-12-02%20at%208.11.43%20PM%20(1).mp4'
  }
];

const ProjectCard = ({
  project,
  index,
}: {
  project: typeof projects[0];
  index: number;
}) => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <article
      ref={ref}
      className={`group gradient-border rounded-2xl overflow-hidden transition-all duration-500 hover:glow-box ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{
        transitionDelay: `${index * 80}ms`,
        transitionDuration: '600ms',
      }}
    >
      {/* IMAGE */}
      <div className="relative h-64 overflow-hidden bg-card">
        <img
          src={project.image}
          alt={`${project.title} project`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />

        {/* CATEGORY */}
        <div className="absolute top-4 left-4">
          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-sm border border-primary/40 font-rajdhani text-xs text-primary uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        {/* FEATURED */}
        {project.featured && (
          <div className="absolute bottom-4 right-4">
            <span className="px-3 py-1 rounded-full bg-primary/15 backdrop-blur-sm border border-primary/40 font-rajdhani text-xs text-primary uppercase tracking-wider">
              Featured Work
            </span>
          </div>
        )}

        {/* HOVER BUTTONS */}
        <div className="absolute inset-0 bg-background/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Button
              variant="hero"
              size="icon"
              className="rounded-full"
            >
              <Github className="w-5 h-5" />
            </Button>
          </a>

          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title}`}
            >
              <Button
                variant="outline"
                size="icon"
                className="rounded-full border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
              >
                <Play className="w-5 h-5" />
              </Button>
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
          >
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
            >
              <ExternalLink className="w-5 h-5" />
            </Button>
          </a>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-orbitron text-xl font-bold text-foreground">
            {project.title}
          </h3>

          {project.type === 'game' && (
            <Gamepad2 className="w-5 h-5 text-primary shrink-0 mt-1" />
          )}

          {project.type === '3d' && (
            <Box className="w-5 h-5 text-primary shrink-0 mt-1" />
          )}

          {project.type === 'experiment' && (
            <Code2 className="w-5 h-5 text-primary shrink-0 mt-1" />
          )}
        </div>

        <p className="font-rajdhani text-muted-foreground mb-5 text-sm leading-relaxed">
          {project.description}
        </p>

        {/* TAGS */}
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* LINKS */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-rajdhani text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>

          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-rajdhani text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Play className="w-4 h-4" />
              Play / View
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const ProjectsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } =
    useScrollAnimation();

  return (
    <section
      id="projects"
      className="py-24 bg-background relative"
    >
      <div className="container mx-auto px-4">

        {/* HEADER */}
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="font-rajdhani text-sm text-primary uppercase tracking-wider mb-4 block">
            Selected Work
          </span>

          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-5">
            Games, <span className="text-gradient">Worlds & Ideas</span>
          </h2>

          <p className="font-rajdhani text-lg text-muted-foreground max-w-3xl mx-auto">
            A selection of games, prototypes, 3D environments, and
            experiments I've created while exploring game design,
            development, and interactive experiences.
          </p>
        </div>

        {/* PORTFOLIO FOCUS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-14">

          <div className="p-5 rounded-xl bg-card border border-border text-center hover:border-primary/40 transition-colors">
            <Gamepad2 className="w-7 h-7 text-primary mx-auto mb-3" />

            <h3 className="font-orbitron text-sm font-bold mb-1">
              Game Design
            </h3>

            <p className="font-rajdhani text-xs text-muted-foreground">
              Gameplay & player experiences
            </p>
          </div>

          <div className="p-5 rounded-xl bg-card border border-border text-center hover:border-primary/40 transition-colors">
            <Palette className="w-7 h-7 text-primary mx-auto mb-3" />

            <h3 className="font-orbitron text-sm font-bold mb-1">
              Level Design
            </h3>

            <p className="font-rajdhani text-xs text-muted-foreground">
              Spaces built for exploration
            </p>
          </div>

          <div className="p-5 rounded-xl bg-card border border-border text-center hover:border-primary/40 transition-colors">
            <Box className="w-7 h-7 text-primary mx-auto mb-3" />

            <h3 className="font-orbitron text-sm font-bold mb-1">
              3D & Worlds
            </h3>

            <p className="font-rajdhani text-xs text-muted-foreground">
              Characters & environments
            </p>
          </div>

          <div className="p-5 rounded-xl bg-card border border-border text-center hover:border-primary/40 transition-colors">
            <Code2 className="w-7 h-7 text-primary mx-auto mb-3" />

            <h3 className="font-orbitron text-sm font-bold mb-1">
              Development
            </h3>

            <p className="font-rajdhani text-xs text-muted-foreground">
              Turning ideas into playable work
            </p>
          </div>

        </div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* FINAL STATEMENT */}
        <div className="max-w-3xl mx-auto text-center mt-16">
          <div className="gradient-border rounded-xl p-6 md:p-8">

            <p className="font-rajdhani text-lg text-muted-foreground leading-relaxed">
              I don't just want to build games that work.
              <span className="text-foreground font-semibold">
                {' '}
                I want to create worlds that make players curious,
                explore, discover, and wonder.
              </span>
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
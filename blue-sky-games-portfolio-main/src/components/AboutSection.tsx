import {
  Code,
  Gamepad2,
  Palette,
  Map,
} from 'lucide-react';

const stats = [
  { value: '7+', label: 'Projects Built' },
  { value: 'Unity', label: 'Game Engine' },
  { value: 'Blender', label: '3D & Environment' },
  { value: 'Godot', label: 'Game Engine' },
];

const skills = [
  { name: 'Game Design', level: 'Strong' },
  { name: 'Level Design', level: 'Strong' },
  { name: 'Unity', level: 'Strong' },
  { name: 'Python', level: 'Strong' },
  { name: 'C#', level: 'Intermediate' },
  { name: 'Blender', level: 'Developing' },
  { name: 'Godot', level: 'Developing' },
  { name: 'Unreal Engine', level: 'Learning' },
];

const focusAreas = [
  {
    icon: Gamepad2,
    label: 'Game Design',
  },
  {
    icon: Map,
    label: 'Level Design',
  },
  {
    icon: Palette,
    label: '3D & World Building',
  },
  {
    icon: Code,
    label: 'Game Development',
  },
];

const getSkillWidth = (level: string) => {
  switch (level) {
    case 'Strong':
      return '85%';
    case 'Intermediate':
      return '65%';
    case 'Developing':
      return '50%';
    case 'Learning':
      return '35%';
    default:
      return '40%';
  }
};

const getSkillBadgeClass = (level: string) => {
  switch (level) {
    case 'Strong':
      return 'bg-green-500/20 text-green-400';
    case 'Intermediate':
      return 'bg-yellow-500/20 text-yellow-400';
    case 'Developing':
      return 'bg-primary/20 text-primary';
    case 'Learning':
      return 'bg-blue-500/20 text-blue-400';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-24 bg-card relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left — About */}
          <div>
            <span className="font-rajdhani text-sm text-primary uppercase tracking-wider mb-4 block">
              About Me
            </span>

            <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6">
              Meet{' '}
              <span className="text-gradient">
                SARVESH
              </span>
            </h2>

            <p className="font-rajdhani text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm a student Game Designer and Developer interested in
              creating interactive worlds, gameplay systems, level designs,
              and 3D environments.
            </p>

            <p className="font-rajdhani text-lg text-muted-foreground mb-6 leading-relaxed">
              What I enjoy most is creating experiences that make players
              want to explore, discover, and wonder. I like turning ideas
              into playable experiences while learning the technical skills
              needed to bring them to life.
            </p>

            <p className="font-rajdhani text-lg text-muted-foreground mb-8 leading-relaxed">
              My work combines game design, game development, 3D modeling,
              world building, and experimentation using tools such as
              Unity, Godot, Python, C#, and Blender.
            </p>

            {/* Vision */}
            <div className="p-5 rounded-lg border border-primary/30 bg-primary/5 mb-8">
              <p className="font-rajdhani text-base text-foreground italic leading-relaxed">
                "I want to create games and worlds that give players a
                reason to explore — and eventually build original games
                through my own studio."
              </p>
            </div>

            {/* Focus Areas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {focusAreas.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors"
                >
                  <item.icon className="w-5 h-5 text-primary shrink-0" />

                  <span className="font-rajdhani text-sm text-foreground">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Skills */}
          <div>
            <h3 className="font-orbitron text-2xl font-bold mb-6 text-foreground">
              Skills &{' '}
              <span className="text-gradient">
                Technologies
              </span>
            </h3>

            <div className="space-y-3 mb-8">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-lg bg-secondary/30 border border-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-orbitron text-sm font-bold text-foreground">
                      {skill.name}
                    </span>

                    <span
                      className={`font-rajdhani text-xs uppercase tracking-wider px-2 py-0.5 rounded-full ${getSkillBadgeClass(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-1000"
                      style={{
                        width: getSkillWidth(skill.level),
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="gradient-border rounded-xl p-4 text-center hover:glow-box transition-shadow duration-300"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <div className="font-orbitron text-2xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>

                  <div className="font-rajdhani text-muted-foreground uppercase tracking-wider text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
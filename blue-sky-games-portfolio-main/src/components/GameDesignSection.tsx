import { Blocks, Compass, Gamepad2, IterationCcw, Map, ScanEye, Sparkles, TestTube2 } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const disciplines = [
  { icon: Sparkles, label: 'Game Concepts' },
  { icon: Gamepad2, label: 'Gameplay Mechanics' },
  { icon: Map, label: 'Level Design' },
  { icon: IterationCcw, label: 'Game Loops' },
  { icon: Compass, label: 'World Building' },
  { icon: ScanEye, label: 'Player Experience' },
  { icon: Blocks, label: 'Game Analysis' },
  { icon: TestTube2, label: 'Prototypes' },
];

const process = ['Concept', 'Core Mechanic', 'Gameplay Loop', 'World', 'Player Experience', 'Prototype'];

const GameDesignSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section id="game-design" className="bg-card py-24">
      <div ref={ref} className={`container mx-auto px-4 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <SectionHeading eyebrow="How I think" title="Game Design" description="I build from the player experience outward—starting with a clear idea, testing the core mechanic, and shaping the world around what the player should feel and discover." />
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map(({ icon: Icon, label }) => (
            <div key={label} className="flex min-h-32 items-end justify-between gap-4 bg-background p-5">
              <span className="font-orbitron text-sm font-semibold text-foreground">{label}</span>
              <Icon className="h-5 w-5 shrink-0 text-primary" />
            </div>
          ))}
        </div>
        <div className="mt-14 border-l-2 border-primary pl-6">
          <p className="mb-6 font-rajdhani text-sm font-semibold uppercase tracking-wider text-primary">Design process</p>
          <div className="flex flex-wrap items-center gap-3">
            {process.map((step, index) => (
              <div key={step} className="flex items-center gap-3">
                <span className="font-orbitron text-sm font-semibold text-foreground">{step}</span>
                {index < process.length - 1 && <span className="text-primary">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameDesignSection;
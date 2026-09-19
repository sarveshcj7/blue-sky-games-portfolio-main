import { ExternalLink, Github } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { experiments } from '@/data/portfolio';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const ExperimentsSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <section id="experiments" className="bg-card py-24">
      <div ref={ref} className={`container mx-auto px-4 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <SectionHeading eyebrow="Learning by making" title="Experiments" description="Smaller builds where I test programming patterns, interaction ideas, arcade systems, and new creative tools." />
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {experiments.map((project) => (
            <article key={project.title} className="flex flex-col bg-background">
              <img src={project.image} alt={project.title} className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <p className="mb-2 font-rajdhani text-xs font-semibold uppercase tracking-wider text-primary">{project.category}</p>
                <h3 className="mb-3 font-orbitron text-lg font-bold text-foreground">{project.title}</h3>
                <p className="mb-5 flex-1 font-rajdhani leading-relaxed text-muted-foreground">{project.summary}</p>
                <a href={project.externalUrl ?? project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-rajdhani text-sm font-semibold uppercase tracking-wider text-primary hover:text-foreground">
                  {project.externalLabel ?? 'View Code'} {project.externalUrl ? <ExternalLink className="h-4 w-4" /> : <Github className="h-4 w-4" />}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperimentsSection;
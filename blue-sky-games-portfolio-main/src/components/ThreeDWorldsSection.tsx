import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '@/components/SectionHeading';
import { caseStudies } from '@/data/portfolio';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const ThreeDWorldsSection = () => {
  const projects = caseStudies.filter((project) => project.slug.includes('3d-model'));
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="worlds" className="bg-background py-24">
      <div ref={ref} className={`container mx-auto px-4 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <SectionHeading eyebrow="Modeling portfolio" title="3D & Worlds" description="Characters and environments built through blockout, development, and final presentation—with attention to silhouette, scale, structure, and how a player might move through the space." />
        <div className="space-y-12">
          {projects.map((project, index) => (
            <article key={project.slug} className="grid items-center gap-8 border-t border-border pt-8 lg:grid-cols-12">
              <div className={`grid grid-cols-2 gap-3 lg:col-span-7 ${index % 2 ? 'lg:order-2' : ''}`}>
                {project.gallery.map((image, imageIndex) => (
                  <img key={image} src={image} alt={`${project.title} ${imageIndex === 0 ? 'primary view' : 'alternate view'}`} className="aspect-[4/3] h-full w-full rounded-md border border-border object-cover" />
                ))}
              </div>
              <div className="lg:col-span-5">
                <p className="mb-2 font-rajdhani text-sm font-semibold uppercase tracking-wider text-primary">{project.category}</p>
                <h3 className="mb-4 font-orbitron text-3xl font-bold text-foreground">{project.title}</h3>
                <p className="mb-6 font-rajdhani text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
                <div className="mb-7 flex flex-wrap gap-2">
                  {project.tools.map((tool) => <span key={tool} className="rounded-sm border border-border bg-card px-3 py-1 font-rajdhani text-xs font-semibold uppercase tracking-wider text-muted-foreground">{tool}</span>)}
                </div>
                <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 font-rajdhani font-semibold uppercase tracking-wider text-primary hover:text-foreground">View case study <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreeDWorldsSection;
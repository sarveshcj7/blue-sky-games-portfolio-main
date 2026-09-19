import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '@/data/portfolio';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const FeaturedProjects = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section aria-label="Featured projects" className="border-y border-border bg-card py-10">
      <div ref={ref} className={`container mx-auto px-4 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <div className="mb-6 flex items-end justify-between gap-6">
          <div>
            <p className="font-rajdhani text-sm font-semibold uppercase tracking-wider text-primary">Selected work</p>
            <h2 className="font-orbitron text-2xl font-bold text-foreground">Featured Projects</h2>
          </div>
          <a href="#games" className="hidden font-rajdhani text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary sm:block">Explore all work</a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project) => project && (
            <Link key={project.slug} to={`/projects/${project.slug}`} className="group relative min-h-64 overflow-hidden rounded-md border border-border bg-background">
              <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="mb-1 font-rajdhani text-xs font-semibold uppercase tracking-wider text-primary">{project.category}</p>
                  <h3 className="font-orbitron text-xl font-bold text-foreground">{project.title}</h3>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
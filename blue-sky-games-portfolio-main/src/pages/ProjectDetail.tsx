import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { getCaseStudy } from '@/data/portfolio';

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getCaseStudy(slug);
  if (!project) return <Navigate to="/" replace />;

  const sections = [
    ['Concept', project.concept],
    ['My Design', project.design],
    ['Gameplay', project.gameplay],
    ['Level / World Design', project.worldDesign],
    ['Development', project.development],
    ['Challenge', project.challenge],
    ['Solution', project.solution],
    ['What I Learned', project.learning],
  ];

  return (
    <main className="min-h-screen bg-background">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft className="h-4 w-4" />Portfolio</Link></Button>
          <span className="font-orbitron text-sm font-bold text-primary">SPARK STUDIO</span>
        </div>
      </header>

      <section className="container mx-auto px-4 pb-16 pt-28">
        <p className="mb-3 font-rajdhani text-sm font-semibold uppercase tracking-wider text-primary">{project.category}</p>
        <h1 className="mb-5 max-w-5xl font-orbitron text-5xl font-bold leading-tight text-foreground md:text-7xl">{project.title}</h1>
        <p className="max-w-3xl font-rajdhani text-xl leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.githubUrl && <Button asChild variant="outline"><a href={project.githubUrl} target="_blank" rel="noreferrer"><Github className="h-4 w-4" />GitHub</a></Button>}
          {project.externalUrl && <Button asChild variant="hero"><a href={project.externalUrl} target="_blank" rel="noreferrer">{project.externalLabel}<ExternalLink className="h-4 w-4" /></a></Button>}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        <div className={`grid gap-4 ${project.gallery.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {project.gallery.map((image, index) => <img key={image} src={image} alt={`${project.title} ${index + 1}`} className="max-h-[42rem] w-full rounded-md border border-border object-cover" />)}
        </div>
      </section>

      <section className="border-y border-border bg-card py-12">
        <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2">
          <div><p className="mb-2 font-rajdhani text-xs font-semibold uppercase tracking-wider text-primary">My Role</p><p className="font-orbitron text-xl font-bold text-foreground">{project.role}</p></div>
          <div><p className="mb-2 font-rajdhani text-xs font-semibold uppercase tracking-wider text-primary">Engine / Tools</p><p className="font-orbitron text-xl font-bold text-foreground">{project.tools.join(' / ')}</p></div>
        </div>
      </section>

      <section className="container mx-auto grid gap-x-16 gap-y-12 px-4 py-20 md:grid-cols-2">
        {sections.map(([heading, text]) => <article key={heading} className="border-t border-border pt-5"><h2 className="mb-3 font-orbitron text-xl font-bold text-foreground">{heading}</h2><p className="font-rajdhani text-lg leading-relaxed text-muted-foreground">{text}</p></article>)}
      </section>

      <section className="bg-card py-16 text-center">
        <p className="mb-3 font-rajdhani text-sm font-semibold uppercase tracking-wider text-primary">Media</p>
        <h2 className="mb-4 font-orbitron text-3xl font-bold text-foreground">Screenshots & Renders</h2>
        <p className="mx-auto mb-8 max-w-xl font-rajdhani text-lg text-muted-foreground">More gameplay clips, GIFs, and development views will be added as the project grows.</p>
        <Button asChild variant="outline"><Link to="/">Explore more projects</Link></Button>
      </section>
    </main>
  );
};

export default ProjectDetail;
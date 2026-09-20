import { Download, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const ResumeSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="resume"
      className="py-24 bg-card relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div
        ref={ref}
        className={`container mx-auto px-4 relative z-10 transition-all duration-700 ${
          isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="max-w-3xl mx-auto text-center">

          {/* Section Label */}
          <span className="font-rajdhani text-sm text-primary uppercase tracking-wider mb-4 block">
            Resume & Profile
          </span>

          {/* Heading */}
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Resume</span>
          </h2>

          {/* Description */}
          <p className="font-rajdhani text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Explore my education, projects, technical skills, creative work,
            and experience in game design and development.
          </p>

          {/* Resume Card */}
          <div className="gradient-border rounded-2xl p-8 md:p-10">

            {/* Icon */}
            <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-6">
              <FileText className="w-10 h-10 text-primary" />
            </div>

            {/* File Information */}
            <h3 className="font-orbitron text-xl md:text-2xl font-bold text-foreground mb-2">
              Sarvesh_Resume.pdf
            </h3>

            <p className="font-rajdhani text-sm text-muted-foreground mb-6">
              Game Designer • Developer • 3D Creator
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                Game Design
              </span>

              <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                Game Development
              </span>

              <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                3D & World Building
              </span>

              <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                Unity • Godot • Blender
              </span>
            </div>

            {/* Download */}
            <a
              href="Sarvesh_Professional_Resume_v2.pdf"
              download="Sarvesh_Professional_Resume_v2.pdf"
            >
              <Button variant="hero" size="xl">
                <Download className="w-5 h-5" />
                Download Resume
              </Button>
            </a>

          </div>

          {/* Small Note */}
          <p className="font-rajdhani text-sm text-muted-foreground mt-6">
            For university applications and academic opportunities.
          </p>

        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
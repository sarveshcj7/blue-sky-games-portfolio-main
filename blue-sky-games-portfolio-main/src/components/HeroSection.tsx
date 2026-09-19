import { ArrowDown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';

const HeroSection = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden scanline"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/65 to-background" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        
        {/* Small Badge */}
        <div
          className="animate-fade-in"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />

            <span className="font-rajdhani text-sm text-primary uppercase tracking-wider">
              Game Designer • Developer • 3D Creator
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h1
          className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          <span className="text-foreground">
            Hi, I'm{' '}
          </span>

          <span className="text-gradient">
            SARVESH
          </span>

          <br />

          <span className="text-foreground">
            Game Designer
          </span>

          <br />

          <span className="text-gradient">
            & Developer
          </span>
        </h1>

        {/* Description */}
        <p
          className="font-rajdhani text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 animate-fade-in"
          style={{ animationDelay: '0.6s' }}
        >
          I create interactive worlds, gameplay systems, and 3D experiences
          that make players explore, discover, and wonder.
        </p>

        {/* Focus Areas */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mb-10 animate-fade-in"
          style={{ animationDelay: '0.7s' }}
        >
          <span className="px-4 py-2 rounded-lg border border-border bg-background/50 font-rajdhani text-sm text-muted-foreground">
            Game Design
          </span>

          <span className="px-4 py-2 rounded-lg border border-border bg-background/50 font-rajdhani text-sm text-muted-foreground">
            Level Design
          </span>

          <span className="px-4 py-2 rounded-lg border border-border bg-background/50 font-rajdhani text-sm text-muted-foreground">
            3D & World Building
          </span>

          <span className="px-4 py-2 rounded-lg border border-border bg-background/50 font-rajdhani text-sm text-muted-foreground">
            Game Development
          </span>
        </div>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
          style={{ animationDelay: '0.8s' }}
        >
          <Button
            variant="hero"
            size="xl"
            onClick={scrollToProjects}
          >
            View My Work
          </Button>

          <Button
            variant="outline"
            size="xl"
            asChild
          >
            <a href="#contact">
              Contact Me
            </a>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in"
          style={{ animationDelay: '1s' }}
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="font-rajdhani text-sm uppercase tracking-wider">
              Scroll Down
            </span>

            <ArrowDown className="w-5 h-5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
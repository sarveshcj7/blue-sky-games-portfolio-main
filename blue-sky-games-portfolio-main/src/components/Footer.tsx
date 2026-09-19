import { Gamepad2, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <Gamepad2 className="w-6 h-6 text-primary" />
            <span className="font-orbitron text-lg font-bold text-gradient">SPARK STUDIO</span>
          </a>

          {/* Copyright */}
          <p className="font-rajdhani text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} SARVESH - SPARK STUDIO. All rights reserved. Built with passion.
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <span className="font-rajdhani text-sm uppercase tracking-wider">Back to Top</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

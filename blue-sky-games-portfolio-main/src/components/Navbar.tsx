import { useState, useEffect } from 'react';
import { Menu, X, Gamepad2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Games', href: '#games' },
  { label: 'Game Design', href: '#game-design' },
  { label: '3D & Worlds', href: '#worlds' },
  { label: 'Experiments', href: '#experiments' },
  { label: 'About', href: '#about' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/90 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 group shrink-0"
            onClick={handleNavClick}
          >
            <Gamepad2 className="w-8 h-8 text-primary transition-all group-hover:animate-pulse-glow" />

            <span className="font-orbitron text-lg lg:text-xl font-bold text-gradient">
              SPARK STUDIO
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-rajdhani text-sm uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary after:scale-x-0 after:origin-right after:transition-transform hover:after:scale-x-100 hover:after:origin-left"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a href="#contact">
              <Button variant="hero" size="lg">
                Contact
              </Button>
            </a>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            aria-label={
              isMobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            className="lg:hidden text-foreground hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border animate-slide-up">
            <div className="flex flex-col items-center gap-5 py-7">

              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-rajdhani text-lg uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              ))}

              <a
                href="#contact"
                onClick={handleNavClick}
              >
                <Button
                  variant="hero"
                  size="lg"
                  className="mt-2"
                >
                  Contact Me
                </Button>
              </a>

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
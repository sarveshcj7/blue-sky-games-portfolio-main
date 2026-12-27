import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  Twitter,
  Instagram,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sarveshcj7@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Tamil Nadu, India',
  },
];

const socialLinks = [
  {
    icon: Github,
    href: 'https://github.com/sarveshcj7',
    label: 'GitHub',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/spark-studio-babb5a2aa ',
    label: 'LinkedIn',
  },
  {
    icon: Twitter,
    href: 'https://x.com/sarveshcj7',
    label: 'Twitter',
  },
  {
    icon: Instagram,
    href: 'https://www.instagram.com/sparkstudio_offi?gwpx=MWdteHlsczVpYTZzNQ==',
    label: 'Instagram',
  },
  {
    icon: Mail,
    href: 'sparkstudio077@gmail.com',
    label: 'Email',
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const mailtoLink = `mailto:sarveshcj7@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-rajdhani text-sm text-primary uppercase tracking-wider mb-4 block">
            Get In Touch
          </span>

          <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>

          <p className="font-rajdhani text-lg text-muted-foreground max-w-2xl mx-auto">
            Interested in my work, game design, or future collaborations?
            Feel free to reach out.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">

          {/* Contact Information */}
          <div>

            <h3 className="font-orbitron text-2xl font-bold mb-8 text-foreground">
              Contact Information
            </h3>

            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>

                  <div>
                    <span className="font-rajdhani text-sm text-muted-foreground uppercase tracking-wider block mb-1">
                      {item.label}
                    </span>

                    <span className="font-rajdhani text-lg text-foreground">
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* What I Do */}
            <div className="gradient-border rounded-xl p-6 mb-10">
              <h4 className="font-orbitron text-lg font-bold text-foreground mb-4">
                What I Love Creating
              </h4>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                  Game Design
                </span>

                <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                  Level Design
                </span>

                <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                  3D Worlds
                </span>

                <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                  Game Development
                </span>

                <span className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-rajdhani text-xs uppercase tracking-wider">
                  Creative Experiences
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-rajdhani text-sm text-muted-foreground uppercase tracking-wider mb-4">
                Find Me Online
              </h4>

              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href !== '#' ? '_blank' : undefined}
                    rel={
                      social.href !== '#'
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:glow-box"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="gradient-border rounded-xl p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid sm:grid-cols-2 gap-6">

                {/* Name */}
                <div>
                  <label className="font-rajdhani text-sm text-muted-foreground uppercase tracking-wider block mb-2">
                    Your Name
                  </label>

                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-rajdhani text-foreground placeholder:text-muted-foreground transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="font-rajdhani text-sm text-muted-foreground uppercase tracking-wider block mb-2">
                    Your Email
                  </label>

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-rajdhani text-foreground placeholder:text-muted-foreground transition-colors"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="font-rajdhani text-sm text-muted-foreground uppercase tracking-wider block mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      subject: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-rajdhani text-foreground placeholder:text-muted-foreground transition-colors"
                  placeholder="Game Design / Collaboration"
                  required
                />
              </div>

              {/* Message */}
              <div>
                <label className="font-rajdhani text-sm text-muted-foreground uppercase tracking-wider block mb-2">
                  Message
                </label>

                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  rows={7}
                  className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-rajdhani text-foreground placeholder:text-muted-foreground transition-colors resize-none"
                  placeholder="Tell me what you'd like to discuss..."
                  required
                />
              </div>

              {/* Submit */}
              <Button
                type="submit"
                variant="hero"
                size="xl"
                className="w-full"
              >
                <Send className="w-5 h-5" />
                Send Message
              </Button>

              <p className="text-center font-rajdhani text-xs text-muted-foreground">
                The message will open in your email app.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
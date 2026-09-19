type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
};

const SectionHeading = ({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) => (
  <div className={align === 'center' ? 'mx-auto mb-12 max-w-3xl text-center' : 'mb-12 max-w-3xl'}>
    <p className="mb-3 font-rajdhani text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
    <h2 className="mb-4 font-orbitron text-3xl font-bold leading-tight text-foreground md:text-5xl">{title}</h2>
    <p className="font-rajdhani text-lg leading-relaxed text-muted-foreground">{description}</p>
  </div>
);

export default SectionHeading;
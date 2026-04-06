interface Props {
  badge?: string;
  title: string;
  subtitle?: string;
}

const SectionTitle = ({ badge, title, subtitle }: Props) => (
  <div className="text-center mb-14">
    {badge && (
      <span className="inline-block px-4 py-1.5 rounded-full bg-blue-light text-primary text-sm font-semibold mb-4">
        {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-4">{title}</h2>
    {subtitle && <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

export default SectionTitle;

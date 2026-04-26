interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export const PageHeader = ({ title, subtitle, eyebrow }: PageHeaderProps) => {
  return (
    <section className="border-b border-border bg-[var(--gradient-hero)]">
      <div className="container py-12 md:py-16 max-w-4xl">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
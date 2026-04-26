export const Footer = () => {
  return (
    <footer className="border-t border-border bg-secondary/40 mt-16">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} AI-Driven Vehicle Service Platform — Research Project</p>
        <p>Department of Computer Science · Final Year Research</p>
      </div>
    </footer>
  );
};
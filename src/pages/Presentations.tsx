import { Presentation, ExternalLink } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const slides = [
  { title: "Proposal Presentation", date: "Placeholder date" },
  { title: "PP1 Slides", date: "Placeholder date" },
  { title: "PP2 Slides", date: "Placeholder date" },
  { title: "Final Presentation", date: "Placeholder date" },
];

const Presentations = () => {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Resources"
        title="Presentations"
        subtitle="Slide decks delivered at each project milestone."
      />
      <div className="container py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
          {slides.map((s) => (
            <Card key={s.title} className="border-border hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-md bg-primary-soft text-primary flex items-center justify-center mb-4">
                  <Presentation className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{s.title}</h3>
                <p className="text-xs text-muted-foreground mb-4">{s.date}</p>
                <Button asChild variant="outline" size="sm">
                  <a href="#" aria-label={`View ${s.title}`}>
                    <ExternalLink className="h-4 w-4" /> View Slides
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default Presentations;
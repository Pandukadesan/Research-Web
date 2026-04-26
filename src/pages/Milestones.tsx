import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

type Status = "completed" | "in-progress" | "upcoming";

const milestones: { title: string; date: string; status: Status; description: string }[] = [
  {
    title: "Project Proposal",
    date: "Placeholder date",
    status: "completed",
    description: "Initial project scope, problem statement, and proposed solution submitted.",
  },
  {
    title: "Progress Presentation 1 (PP1)",
    date: "Placeholder date",
    status: "in-progress",
    description: "Early prototype, dataset preparation, and initial model results.",
  },
  {
    title: "Progress Presentation 2 (PP2)",
    date: "Placeholder date",
    status: "upcoming",
    description: "Refined models, blockchain integration, and end-to-end demo.",
  },
  {
    title: "Final Submission",
    date: "Placeholder date",
    status: "upcoming",
    description: "Final thesis, research paper, and complete working system.",
  },
  {
    title: "Viva",
    date: "Placeholder date",
    status: "upcoming",
    description: "Final defense and project evaluation.",
  },
];

const statusMeta: Record<Status, { label: string; icon: typeof CheckCircle2; className: string }> = {
  completed: { label: "Completed", icon: CheckCircle2, className: "text-primary bg-primary-soft" },
  "in-progress": { label: "In Progress", icon: Clock, className: "text-primary bg-primary-soft" },
  upcoming: { label: "Upcoming", icon: Circle, className: "text-muted-foreground bg-accent" },
};

const Milestones = () => {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Project Timeline"
        title="Milestones"
        subtitle="Key checkpoints from proposal through final viva."
      />
      <div className="container py-12 md:py-16 max-w-3xl">
        <ol className="relative border-l border-border pl-6 space-y-8">
          {milestones.map((m) => {
            const meta = statusMeta[m.status];
            const Icon = meta.icon;
            return (
              <li key={m.title} className="relative">
                <span
                  className={cn(
                    "absolute -left-[34px] flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-background",
                    meta.className,
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <h3 className="text-lg font-semibold text-foreground">{m.title}</h3>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
                      meta.className,
                    )}
                  >
                    {meta.label}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{m.date}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </PageLayout>
  );
};

export default Milestones;
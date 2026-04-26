import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

const sections = [
  {
    id: "literature-survey",
    title: "Literature Survey",
    body:
      "Existing vehicle service systems are fragmented across workshops, manufacturers, and regulators. Most rely on paper records or siloed databases, leaving little room for cross-verification. Prior research has explored isolated AI techniques for fault detection or cost estimation, but very few studies attempt an integrated, end-to-end pipeline. Blockchain has been proposed for automotive provenance, yet rarely combined with predictive ML to deliver actionable transparency to vehicle owners.",
  },
  {
    id: "research-gap",
    title: "Research Gap",
    body:
      "There is no unified platform that combines acoustic fault detection, repair cost prediction, mileage fraud validation, and tamper-proof service records in one system. Current solutions address individual problems but do not deliver a single trusted source of vehicle history that owners, mechanics, and buyers can all rely on.",
  },
  {
    id: "research-problem",
    title: "Research Problem",
    body:
      "Vehicle owners face mileage fraud during resale, opaque and inconsistent repair pricing, and faults that are detected too late — often only after costly damage has occurred. Service centres lack tools for early diagnosis, and there is no shared, verifiable record of work performed on a vehicle.",
  },
];

const objectives = [
  "Build an integrated AI platform that detects vehicle faults early from engine acoustics.",
  "Provide accurate, fair repair cost predictions using historical service data.",
  "Detect odometer tampering and mileage fraud through anomaly validation.",
  "Maintain immutable, verifiable service records on a public blockchain.",
  "Deliver a transparent experience for owners, workshops, and prospective buyers.",
];

const methodology = [
  "Collect engine audio samples and extract MFCC features for acoustic analysis.",
  "Train an XGBoost classifier to identify fault categories from acoustic signatures.",
  "Train Random Forest and LSTM models on historical repair data for cost prediction.",
  "Cross-validate reported mileage against service history using AI-driven anomaly checks.",
  "Write verified service events to an Ethereum smart contract for tamper-proof records.",
  "Expose results to users through a unified web interface.",
];

const technologies = [
  "XGBoost",
  "Random Forest",
  "LSTM",
  "MFCC",
  "YAMNet",
  "Ethereum",
  "Solidity",
  "Python",
];

const Domain = () => {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Research Domain"
        title="Domain, Problem, and Approach"
        subtitle="Background, gaps, objectives, methodology, and the technology stack behind the platform."
      />
      <div className="container py-12 md:py-16 max-w-4xl space-y-12">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24">
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">{s.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{s.body}</p>
          </section>
        ))}

        <section id="objectives" className="scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">Objectives</h2>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
            {objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </section>

        <section id="methodology" className="scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">Methodology</h2>
          <ol className="list-decimal pl-6 space-y-2 text-muted-foreground leading-relaxed">
            {methodology.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
        </section>

        <section id="technologies" className="scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-3">Technologies Used</h2>
          <Card className="border-border">
            <CardContent className="p-6 flex flex-wrap gap-2">
              {technologies.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-md border border-border bg-primary-soft text-primary px-3 py-1 text-sm font-medium"
                >
                  {t}
                </span>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </PageLayout>
  );
};

export default Domain;
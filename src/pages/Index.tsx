import { Link } from "react-router-dom";
import { ArrowRight, Activity, DollarSign, ShieldCheck, Link2 } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Activity,
    title: "Acoustic Fault Detection",
    description:
      "Detect engine and component faults early using MFCC audio features classified with XGBoost.",
  },
  {
    icon: DollarSign,
    title: "Repair Cost Prediction",
    description:
      "Estimate fair, accurate repair costs with Random Forest and LSTM models trained on historical service data.",
  },
  {
    icon: ShieldCheck,
    title: "Mileage Fraud Detection",
    description:
      "Validate odometer readings and flag tampering using AI-driven anomaly detection across service records.",
  },
  {
    icon: Link2,
    title: "Blockchain Service Records",
    description:
      "Store immutable, verifiable vehicle service history on Ethereum to ensure transparency and trust.",
  },
];

const Index = () => {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="bg-[var(--gradient-hero)] border-b border-border">
        <div className="container py-16 md:py-24 max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            Final Year Research Project
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
            AI-Driven Vehicle Service Platform for Transparency,
            Predictive Maintenance, and Fraud Detection
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl">
            An integrated platform that combines machine learning and blockchain to bring
            transparency, accuracy, and trust to the vehicle service industry. Our research
            tackles mileage fraud, opaque repair costs, and late fault detection through a
            unified intelligent system.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/domain">
                Explore Domain <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/documents">View Documents</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="container py-16 md:py-20">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Core Features
          </h2>
          <p className="mt-3 text-muted-foreground">
            Four research components working together to deliver a transparent and intelligent
            vehicle service experience.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="border-border hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-md bg-primary-soft text-primary flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;

import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";

const supervisors = [
  { name: "Nelum Chathuranga", role: "Supervisor", affiliation: "Department, University", image: "/nelum.jpeg" },
  { name: "Kaushika Kahatapitiya", role: "Co-Supervisor", affiliation: "Department, University", image: "/kaushika.png" },
];

const team = [
  { name: "Member One", index: "IT21330278", specialization: "Acoustic Fault Detection", image: "/dinal.jpeg" },
  { name: "Member Two", index: "IT22273994", specialization: "Repair Cost Prediction", image: "/sasidu.jpeg" },
  { name: "Member Three", index: "IT22552556", specialization: "Mileage Fraud Detection", image: "/panduka.jpeg" },
  { name: "Member Four", index: "IT22229434", specialization: "Repair Time Estimator", image: "/kavindu.jpeg" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const PersonCard = ({
  name,
  primary,
  secondary,
  image,
}: {
  name: string;
  primary: string;
  secondary?: string;
  image?: string | null;
}) => (
  <Card className="border-border">
    <CardContent className="p-6 flex flex-col items-center gap-4 text-center">
      {image ? (
        <img 
          src={image} 
          alt={name}
          className="w-32 h-32 rounded-full object-cover shrink-0"
        />
      ) : (
        <div className="w-32 h-32 rounded-full bg-primary-soft text-primary flex items-center justify-center font-semibold text-2xl shrink-0">
          {initials(name)}
        </div>
      )}
      <div>
        <h3 className="font-semibold text-foreground text-lg">{name}</h3>
        <p className="text-sm text-primary">{primary}</p>
        {secondary && <p className="text-sm text-muted-foreground mt-1">{secondary}</p>}
      </div>
    </CardContent>
  </Card>
);

const About = () => {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="About"
        title="About Us"
        subtitle="The supervisors and student researchers behind the project."
      />
      <div className="container py-12 md:py-16 max-w-5xl space-y-12">
        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-5">Supervisors</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {supervisors.map((s) => (
              <PersonCard 
                key={s.name} 
                name={s.name} 
                primary={s.role} 
                secondary={s.affiliation}
                image={s.image}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-5">Team Members</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {team.map((m) => (
              <PersonCard 
                key={m.name} 
                name={m.name} 
                primary={m.specialization} 
                secondary={m.index}
                image={m.image}
              />
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default About;
import { FileText, Download } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const documents = [
  { 
    title: "Project Proposal Reports", 
    description: "Initial proposal outlining problem, scope, and approach.",
    pdfPaths: [
      "/Documents/dinal_proposal.pdf",
      "/Documents/kavindu_proposal.pdf",
      "/Documents/panduka_proposal.pdf",
      "/Documents/sasindu_proposal.pdf"
    ],
    isMultiple: true
  },
  { 
    title: "Final Thesis", 
    description: "Complete thesis document with full methodology and results.",
    pdfPath: "/Documents/Final Thesis.pdf",
    isMultiple: false
  },
  { 
    title: "Research Paper", 
    description: "Conference/journal paper summarizing the work.",
    pdfPath: "/Documents/Research Paper.pdf",
    isMultiple: false
  },
];

const downloadMultipleFiles = (urls: string[]) => {
  urls.forEach((url, index) => {
    // Small delay between downloads to prevent browser blocking
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = url;
      link.download = url.split('/').pop() || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, index * 200); // 200ms delay between each download
  });
};

const Documents = () => {
  return (
    <PageLayout>
      <PageHeader
        eyebrow="Resources"
        title="Documents"
        subtitle="Reports and written artifacts produced throughout the project."
      />
      <div className="container py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((d) => (
            <Card key={d.title} className="border-border hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-md bg-primary-soft text-primary flex items-center justify-center mb-4">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{d.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{d.description}</p>
                <Button 
                  asChild 
                  variant="outline" 
                  size="sm"
                  onClick={d.isMultiple ? (e) => {
                    e.preventDefault();
                    downloadMultipleFiles(d.pdfPaths);
                  } : undefined}
                >
                  {d.isMultiple ? (
                    <a href="#" aria-label={`Download ${d.title}`}>
                      <Download className="h-4 w-4" /> Download All PDFs ({d.pdfPaths.length} files)
                    </a>
                  ) : (
                    <a 
                      href={d.pdfPath} 
                      download
                      aria-label={`Download ${d.title}`}
                    >
                      <Download className="h-4 w-4" /> Download PDF
                    </a>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  );
};

export default Documents;
import { ExternalLink, Folder } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Shipment Tracking System",
    description: "Developed an Excel-based tracking system for managing shipment data, costs, and delivery schedules.",
    tags: ["Excel", "Data Management", "Reporting"],
  },
  {
    title: "Data Entry Automation",
    description: "Implemented double-check procedures that reduced data entry errors by 30% in shipping operations.",
    tags: ["Process Improvement", "Quality Control"],
  },
  {
    title: "Personnel Records Management",
    description: "Maintained accurate records for 300+ personnel with zero errors over 6 months during military service.",
    tags: ["Data Entry", "Confidentiality", "Records"],
  },
];

export const Portfolio = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
          Portfolio
        </h2>
        <div
          ref={ref}
          className={`max-w-5xl mx-auto grid md:grid-cols-3 gap-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {projects.map((project, index) => (
            <Card
              key={index}
              className="border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 group overflow-hidden"
            >
              <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <Folder className="h-16 w-16 text-primary/40 group-hover:text-primary/60 transition-colors" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
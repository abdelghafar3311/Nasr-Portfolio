import { Briefcase, Ship, Shield } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const experiences = [
  {
    title: "Data Entry – Shipping Office",
    icon: Ship,
    responsibilities: [
      "Entered and managed shipment data using Excel and internal systems",
      "Tracked orders, calculated shipping costs, and updated clients",
      "Handled customer inquiries via chat and phone",
      "Maintained organized shipment records and generated reports",
    ],
  },
  {
    title: "Data Entry – Military Service",
    icon: Shield,
    responsibilities: [
      "Processed and maintained military records accurately",
      "Entered operational and administrative data into databases",
      "Ensured data accuracy and confidentiality",
    ],
  },
];

export const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
          Experience
        </h2>
        <div
          ref={ref}
          className={`max-w-4xl mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative md:pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-5 h-5 bg-primary rounded-full border-4 border-background hidden md:block" />

                  <Card className="border-none shadow-lg">
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <exp.icon className="h-5 w-5 text-primary" />
                        </div>
                        <CardTitle className="text-lg">{exp.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="flex items-start gap-2 text-muted-foreground"
                          >
                            <Briefcase className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
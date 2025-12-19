import { GraduationCap, Award, BookOpen } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Education = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
          Education
        </h2>
        <div
          ref={ref}
          className={`max-w-2xl mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <Card className="border-none shadow-lg overflow-hidden">
            <div className="h-2 bg-primary" />
            <CardHeader className="pb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-xl">Faculty of Commerce</CardTitle>
                  <p className="text-muted-foreground">Cairo University - 2024</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">
                  Specialized in Cost and Management Accounting
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">
                  Military Service Status: Exemplary
                </span>
              </div>
              <p className="text-sm text-muted-foreground pt-2 border-t border-border">
                Skills developed: Financial analysis, budgeting, cost control, and business
                management principles.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
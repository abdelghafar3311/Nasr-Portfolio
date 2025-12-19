import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Card, CardContent } from "@/components/ui/card";

export const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className={`max-w-3xl mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
            About Me
          </h2>
          <Card className="border-none shadow-lg">
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Detail-oriented Data Entry Specialist with strong proficiency in Microsoft Office
                (Excel, Word). Skilled in accurately entering, organizing, and managing large
                volumes of data. Able to maintain data integrity, generate reports, and support
                efficient workflows. Quick learner, reliable, and committed to delivering precise
                results under deadlines.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
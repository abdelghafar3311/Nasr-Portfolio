import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Technical Skills",
    skills: ["Microsoft Excel", "Microsoft Word", "Data Entry", "Computer Literacy"],
  },
  {
    title: "Soft Skills",
    skills: ["Analytical Thinking", "Problem-Solving", "Accuracy & Attention to Detail", "Communication"],
  },
  {
    title: "Languages",
    skills: ["Arabic (Native)", "English (Reading & Writing)"],
  },
];

export const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
          Skills
        </h2>
        <div
          ref={ref}
          className={`max-w-4xl mx-auto grid md:grid-cols-3 gap-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {skillCategories.map((category, index) => (
            <div key={index} className="text-center">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
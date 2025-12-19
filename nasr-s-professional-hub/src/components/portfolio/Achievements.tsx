import { TrendingUp, Target, CheckCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const achievements = [
  { metric: "30%", description: "Reduced data entry errors", icon: TrendingUp },
  { metric: "500+", description: "Shipment records per week", icon: Target },
  { metric: "100%", description: "Accuracy maintained", icon: CheckCircle },
  { metric: "25%", description: "Improved tracking efficiency", icon: TrendingUp },
  { metric: "15%", description: "Customer satisfaction increase", icon: Target },
  { metric: "10%", description: "Delivery delays reduced", icon: CheckCircle },
  { metric: "300+", description: "Personnel records managed", icon: Target },
  { metric: "0%", description: "Errors over 6 months", icon: CheckCircle },
  { metric: "20%", description: "Report preparation time saved", icon: TrendingUp },
  { metric: "30%", description: "Retrieval time improved", icon: TrendingUp },
];

export const Achievements = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="achievements" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
          Achievements
        </h2>
        <div
          ref={ref}
          className={`max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-card p-4 rounded-lg shadow-md text-center hover:shadow-lg hover:-translate-y-1 transition-all group"
            >
              <achievement.icon className="h-6 w-6 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-2xl font-bold text-primary">{achievement.metric}</p>
              <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
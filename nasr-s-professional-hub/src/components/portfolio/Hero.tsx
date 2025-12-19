import { Mail, Phone, Linkedin, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  { icon: Mail, href: "mailto:nsrmghty@gmail.com", label: "nsrmghty@gmail.com" },
  { icon: Phone, href: "tel:01151488237", label: "01151488237" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/nasmoghny", label: "LinkedIn" },
  { icon: MapPin, href: "#", label: "Al-Badrasheen, Giza" },
];

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Nasr Moghny Mohammed
          </h1>
          <p className="text-xl md:text-2xl text-primary font-medium mb-8">
            Office & Data Support Specialist
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border text-sm text-muted-foreground hover:text-primary hover:border-primary transition-all hover:shadow-md"
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </a>
            ))}
          </div>

          <Button
            size="lg"
            asChild
            className="rounded-full px-8"
          >
            <a href="#portfolio">View My Work</a>
          </Button>
        </div>
      </div>
    </section>
  );
};
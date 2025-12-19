import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

const contactLinks = [
  { icon: Mail, href: "mailto:nsrmghty@gmail.com", label: "nsrmghty@gmail.com" },
  { icon: Phone, href: "tel:01151488237", label: "01151488237" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/nasmoghny", label: "LinkedIn" },
  { icon: MapPin, href: "#", label: "Al-Badrasheen, Giza" },
];

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Nasr Moghny Mohammed
              </h3>
              <p className="text-muted-foreground">
                Office & Data Support Specialist
              </p>
            </div>
            <div className="flex flex-wrap gap-4 md:justify-end">
              {contactLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Nasr Moghny Mohammed. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
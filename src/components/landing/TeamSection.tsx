import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";
import { Code2, Brain, FolderKanban } from "lucide-react";

const team = [
  {
    name: "Fama Gueye",
    role: "Chef de projet",
    icon: FolderKanban,
    color: "bg-secondary/30",
  },
  {
    name: "Sambou Sarr",
    role: "Développeur Full Stack",
    icon: Code2,
    color: "bg-primary/10",
  },
  {
    name: "El Hadji Abdou Aziz Fall",
    role: "Ingénieur IA & Data Science",
    icon: Brain,
    color: "bg-accent/10",
  },
];

const TeamSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="equipe" className="section-padding bg-muted/50">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <SectionTitle
          badge="🤝 L'équipe"
          title="Les esprits derrière SavoirExpress"
          subtitle="Une équipe passionnée et complémentaire."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((t) => (
            <div key={t.name} className="bg-card rounded-2xl p-8 card-elevated border border-border text-center group">
              <div className={`w-20 h-20 rounded-2xl ${t.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <t.icon className="w-9 h-9 text-foreground/70" />
              </div>
              <h3 className="font-serif font-bold text-xl text-foreground mb-1">{t.name}</h3>
              <p className="text-muted-foreground text-sm">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";
import { Baby, School, Building, GraduationCap, Briefcase, BookOpenCheck, Calculator, FlaskConical, Languages, Globe, Monitor, PenTool } from "lucide-react";

const levels = [
  { icon: Baby, label: "Préscolaire" },
  { icon: School, label: "Élémentaire" },
  { icon: Building, label: "Collège" },
  { icon: GraduationCap, label: "Lycée" },
  { icon: GraduationCap, label: "Université" },
  { icon: Briefcase, label: "Formation Pro" },
  { icon: BookOpenCheck, label: "Alphabétisation" },
];

const subjects = [
  { icon: Calculator, label: "Mathématiques" },
  { icon: FlaskConical, label: "Sciences (SVT, PC)" },
  { icon: PenTool, label: "Français" },
  { icon: Languages, label: "Anglais" },
  { icon: Globe, label: "Histoire-Géo" },
  { icon: Monitor, label: "Informatique" },
];

const LevelsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="niveaux" className="section-padding bg-muted/50">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <SectionTitle
          badge="📚 Niveaux & Matières"
          title="Du préscolaire à l'université"
          subtitle="Tous les niveaux et matières du programme sénégalais sont couverts."
        />

        <div className="mb-12">
          <h3 className="font-serif font-bold text-xl text-foreground mb-6 text-center">Niveaux d'enseignement</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {levels.map((l) => (
              <div key={l.label} className="flex items-center gap-3 px-5 py-3 bg-card rounded-xl card-elevated border border-border">
                <l.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-foreground">{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-serif font-bold text-xl text-foreground mb-6 text-center">Matières enseignées</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {subjects.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-3 p-5 bg-card rounded-xl card-elevated border border-border text-center">
                <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Documentation */}
        <div className="mt-12 bg-card rounded-2xl p-8 border border-border card-elevated">
          <h3 className="font-serif font-bold text-xl text-foreground mb-4 text-center">📝 Contenus pédagogiques</h3>
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {[
              { title: "Cours vidéo & PDF", desc: "Contenus gratuits et premium adaptés au programme" },
              { title: "Fiches de révision", desc: "Synthèses claires pour chaque chapitre" },
              { title: "Annales corrigées", desc: "Exercices et sujets d'examen avec corrections" },
            ].map((c) => (
              <div key={c.title}>
                <h4 className="font-semibold text-foreground mb-1">{c.title}</h4>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LevelsSection;

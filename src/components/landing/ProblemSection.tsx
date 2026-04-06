import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";
import { AlertTriangle, TrendingDown, MapPin, DollarSign } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    title: "Manque d'accès",
    desc: "De nombreux élèves n'ont pas accès à des enseignants de qualité, surtout en zone rurale.",
  },
  {
    icon: TrendingDown,
    title: "Taux d'échec élevé",
    desc: "Sans accompagnement personnalisé, beaucoup d'élèves décrochent ou échouent aux examens.",
  },
  {
    icon: MapPin,
    title: "Distance géographique",
    desc: "Trouver un bon répétiteur à proximité reste un défi majeur pour les familles.",
  },
  {
    icon: DollarSign,
    title: "Coûts élevés",
    desc: "Les cours particuliers traditionnels sont souvent inaccessibles financièrement.",
  },
];

const ProblemSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="problematique" className="section-padding bg-background">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <SectionTitle
          badge="🎯 La problématique"
          title="Pourquoi SavoirExpress ?"
          subtitle="Au Sénégal, l'accès à un enseignement de qualité reste un défi. SavoirExpress apporte la solution."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className="bg-card rounded-2xl p-6 card-elevated border border-border"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
                <p.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">{p.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block px-8 py-4 rounded-2xl bg-green-light border border-accent/20">
            <p className="text-accent font-semibold text-lg">
              ✅ SavoirExpress rend l'éducation accessible, abordable et de qualité pour tous.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;

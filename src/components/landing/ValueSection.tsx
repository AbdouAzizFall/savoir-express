import { useScrollReveal } from "@/hooks/useScrollReveal";
import { CheckCircle2 } from "lucide-react";

const values = [
  "Adapté au programme sénégalais",
  "Accès rapide à des enseignants qualifiés et vérifiés",
  "Apprentissage flexible : en ligne ou à domicile",
  "Cours gratuits et payants pour tous les budgets",
  "Paiement local sécurisé (Wave, Orange Money)",
  "Plateforme simple, rapide et efficace",
];

const ValueSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="section-padding bg-hero relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-primary-foreground/5 animate-float" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-gold/10 animate-float" style={{ animationDelay: "3s" }} />
      </div>

      <div ref={ref} className={`relative max-w-4xl mx-auto text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm font-semibold mb-4 backdrop-blur-sm border border-primary-foreground/20">
          ⭐ Valeur ajoutée
        </span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-10">
          Pourquoi choisir SavoirExpress ?
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 text-left">
          {values.map((v) => (
            <div key={v} className="flex items-start gap-3 px-5 py-4 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/15">
              <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
              <p className="text-primary-foreground/90 text-sm font-medium">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueSection;

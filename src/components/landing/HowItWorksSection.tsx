import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";
import { UserPlus, Search, BookCheck } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Inscrivez-vous",
    desc: "Créez votre profil en quelques clics — élève, parent ou répétiteur.",
  },
  {
    icon: Search,
    step: "02",
    title: "Trouvez votre match",
    desc: "Recherchez le répétiteur idéal par matière, niveau, localisation et avis.",
  },
  {
    icon: BookCheck,
    step: "03",
    title: "Apprenez & progressez",
    desc: "Suivez vos cours en ligne ou à domicile, et mesurez votre progression.",
  },
];

const HowItWorksSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="comment" className="section-padding bg-muted/50">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <SectionTitle
          badge="🚀 Comment ça marche"
          title="Simple, rapide, efficace"
          subtitle="Trois étapes pour transformer votre parcours éducatif."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.step} className="relative text-center group">
              {i < 2 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-px bg-border" />
              )}
              <div className="relative mx-auto w-20 h-20 rounded-2xl bg-hero flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <s.icon className="w-8 h-8 text-primary-foreground" />
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                  {s.step}
                </span>
              </div>
              <h3 className="font-serif font-bold text-xl text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

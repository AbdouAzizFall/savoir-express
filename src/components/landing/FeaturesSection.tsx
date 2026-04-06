import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";
import { Search, MessageCircle, BarChart3, CreditCard, Star, MapPin, Video, UsersRound } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Recherche intelligente",
    desc: "Trouvez le répétiteur idéal par niveau, matière, localisation et avis.",
  },
  {
    icon: MapPin,
    title: "Proximité géographique",
    desc: "Suggestion des répétiteurs les plus proches de chez vous.",
  },
  {
    icon: MessageCircle,
    title: "Chat intégré",
    desc: "Communiquez directement avec votre répétiteur et posez vos questions.",
  },
  {
    icon: BarChart3,
    title: "Suivi de progression",
    desc: "Tableau de bord avec historique des cours, évaluations et statistiques.",
  },
  {
    icon: CreditCard,
    title: "Paiement sécurisé",
    desc: "Payez facilement via Wave, Orange Money. Gestion d'abonnements incluse.",
  },
  {
    icon: Star,
    title: "Évaluations & Avis",
    desc: "Notez les répétiteurs et consultez le classement des meilleurs enseignants.",
  },
  {
    icon: Video,
    title: "Cours en ligne",
    desc: "Suivez vos cours depuis chez vous en vidéo, où que vous soyez.",
  },
  {
    icon: UsersRound,
    title: "Cours en groupe",
    desc: "Rejoignez des sessions de groupe pour apprendre ensemble et réduire les coûts.",
  },
];

const FeaturesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="fonctionnalites" className="section-padding bg-background">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <SectionTitle
          badge="💡 Fonctionnalités"
          title="Tout ce qu'il vous faut"
          subtitle="Des outils puissants pour une expérience éducative complète."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group bg-card rounded-2xl p-6 card-elevated border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <f.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

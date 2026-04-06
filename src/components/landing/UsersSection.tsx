import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";
import { GraduationCap, Users, BookOpen, Shield } from "lucide-react";

const users = [
  {
    icon: GraduationCap,
    title: "Élèves & Étudiants",
    color: "bg-primary/10 text-primary",
    features: [
      "Création de profil (niveau, matières, objectifs)",
      "Recherche de répétiteurs qualifiés",
      "Accès aux cours gratuits et payants",
      "Suivi de progression personnalisé",
    ],
  },
  {
    icon: Users,
    title: "Parents",
    color: "bg-secondary/30 text-secondary-foreground",
    features: [
      "Suivi pédagogique des enfants",
      "Choix et validation des répétiteurs",
      "Paiement sécurisé (Wave, Orange Money)",
      "Consultation des résultats et évaluations",
    ],
  },
  {
    icon: BookOpen,
    title: "Répétiteurs",
    color: "bg-accent/10 text-accent",
    features: [
      "Profil professionnel vérifié",
      "Définition des matières et disponibilités",
      "Cours en ligne ou présentiel",
      "Gestion simplifiée des élèves",
    ],
  },
  {
    icon: Shield,
    title: "Administrateur",
    color: "bg-muted text-muted-foreground",
    features: [
      "Gestion globale de la plateforme",
      "Validation des profils répétiteurs",
      "Gestion des paiements",
      "Modération des contenus",
    ],
  },
];

const UsersSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="utilisateurs" className="section-padding bg-background">
      <div ref={ref} className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <SectionTitle
          badge="👥 Pour qui ?"
          title="Une plateforme pour tous"
          subtitle="Chaque utilisateur a un espace dédié, adapté à ses besoins."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {users.map((u) => (
            <div key={u.title} className="bg-card rounded-2xl p-6 card-elevated border border-border flex flex-col">
              <div className={`w-12 h-12 rounded-xl ${u.color} flex items-center justify-center mb-4`}>
                <u.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-3">{u.title}</h3>
              <ul className="space-y-2 flex-1">
                {u.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-0.5">•</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UsersSection;

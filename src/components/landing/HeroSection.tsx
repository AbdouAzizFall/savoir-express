import { BookOpen, Users, GraduationCap } from "lucide-react";

const HeroSection = () => (
  <section id="hero" className="relative min-h-screen flex items-center justify-center bg-hero overflow-hidden">
    {/* Decorative shapes */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-gold/10 animate-float" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-primary-foreground/5 animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-accent/10 animate-float" style={{ animationDelay: "4s" }} />
    </div>

    <div className="relative z-10 max-w-5xl mx-auto text-center px-4 py-32">
      <div className="animate-slide-up">
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/10 text-primary-foreground/90 text-sm font-medium mb-6 backdrop-blur-sm border border-primary-foreground/20">
          🇸🇳 Plateforme éducative sénégalaise
        </span>
      </div>

      <h1 className="animate-slide-up-delay-1 text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary-foreground leading-tight mb-6">
        L'excellence éducative
        <br />
        <span className="text-gradient-gold">à portée de clic</span>
      </h1>

      <p className="animate-slide-up-delay-2 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed">
        SavoirExpress connecte élèves, parents et répétiteurs qualifiés pour un apprentissage
        adapté au programme sénégalais. En ligne ou à domicile.
      </p>

      <div className="animate-slide-up-delay-3 flex flex-wrap justify-center gap-6 mb-16">
        {[
          { icon: GraduationCap, label: "Élèves & Étudiants", count: "Tous niveaux" },
          { icon: Users, label: "Répétiteurs qualifiés", count: "Vérifiés" },
          { icon: BookOpen, label: "Cours adaptés", count: "Gratuits & Payants" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3 px-5 py-3 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/15">
            <item.icon className="w-5 h-5 text-gold" />
            <div className="text-left">
              <p className="text-sm font-semibold text-primary-foreground">{item.label}</p>
              <p className="text-xs text-primary-foreground/60">{item.count}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="animate-slide-up-delay-4">
        <a
          href="#problematique"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-secondary text-secondary-foreground font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          Découvrir SavoirExpress
          <span className="animate-bounce">↓</span>
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;

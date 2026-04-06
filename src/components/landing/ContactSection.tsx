import { useScrollReveal } from "@/hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";
import { Mail, Phone, Facebook, Instagram, Linkedin } from "lucide-react";

const contacts = [
  { icon: Phone, label: "+221 77 401 43 63" },
  { icon: Phone, label: "+221 77 247 61 60" },
  { icon: Phone, label: "+221 77 278 48 85" },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

const ContactSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="section-padding bg-background">
      <div ref={ref} className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <SectionTitle
          badge="📩 Contact"
          title="Restons en contact"
          subtitle="Une question ? N'hésitez pas à nous joindre."
        />

        <div className="bg-card rounded-2xl p-8 md:p-12 card-elevated border border-border">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Email */}
            <div>
              <h3 className="font-serif font-bold text-xl text-foreground mb-6">Écrivez-nous</h3>
              <a
                href="mailto:savoirexpress221@gmail.com"
                className="flex items-center gap-3 px-5 py-4 rounded-xl bg-blue-light hover:bg-primary/10 transition-colors group"
              >
                <Mail className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium text-foreground">savoirexpress221@gmail.com</span>
              </a>

              <h4 className="font-semibold text-foreground mt-8 mb-4">Appelez-nous / WhatsApp</h4>
              <div className="space-y-3">
                {contacts.map((c) => (
                  <a
                    key={c.label}
                    href={`https://wa.me/${c.label.replace(/[\s+]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-5 py-3 rounded-xl bg-green-light hover:bg-accent/15 transition-colors group"
                  >
                    <c.icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-foreground">{c.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-serif font-bold text-xl text-foreground mb-6">Suivez-nous</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                Retrouvez-nous sur WhatsApp, Facebook, TikTok, LinkedIn et Instagram pour les dernières actualités et contenus éducatifs.
              </p>

              <div className="grid grid-cols-3 gap-4">
                {socials.map((s) => (
                  <div
                    key={s.label}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl bg-muted hover:bg-primary/10 transition-colors group cursor-pointer"
                  >
                    <s.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-primary">{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-4">
                {/* TikTok */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-muted hover:bg-primary/10 transition-colors group cursor-pointer">
                  <svg className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 3.76.92V6.22a4.84 4.84 0 0 1-0-.47z"/>
                  </svg>
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-primary">TikTok</span>
                </div>
                {/* WhatsApp */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-green-light hover:bg-accent/15 transition-colors group cursor-pointer">
                  <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                  </svg>
                  <span className="text-sm font-medium text-foreground">WhatsApp</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

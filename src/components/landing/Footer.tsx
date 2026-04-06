const Footer = () => (
  <footer className="bg-foreground py-10 px-4">
    <div className="max-w-6xl mx-auto text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-hero flex items-center justify-center">
          <span className="text-primary-foreground font-bold">S</span>
        </div>
        <span className="font-serif font-bold text-lg text-background">SavoirExpress</span>
      </div>
      <p className="text-background/60 text-sm mb-2">
        L'excellence éducative à portée de clic 🇸🇳
      </p>
      <p className="text-background/40 text-xs">
        © {new Date().getFullYear()} SavoirExpress. Tous droits réservés.
      </p>
    </div>
  </footer>
);

export default Footer;

import { Shield } from "lucide-react";

const Footer = () => (
  <footer className="bg-nav text-nav-foreground/70 py-6 mt-auto">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
      <div className="flex items-center gap-2">
        <Shield className="w-4 h-4 text-risk-medium" />
        <span className="font-semibold text-nav-foreground">GeoStražar</span>
        <span className="text-nav-foreground/50">|</span>
        <span>Sistem za praćenje prirodnih nepogoda</span>
      </div>
      <div className="text-nav-foreground/50">
        Kontakt: info@geostrazar.rs · © 2025 GeoStražar Demo
      </div>
    </div>
  </footer>
);

export default Footer;

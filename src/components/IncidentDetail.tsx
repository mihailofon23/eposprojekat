import { SerbiaIncident } from "@/types/incidents";
import { Flame, Activity, AlertTriangle, Calendar, MapPin, Info } from "lucide-react";

interface IncidentDetailProps {
  incident: SerbiaIncident;
  onClose: () => void;
}

const riskConfig = {
  visok: { bg: "bg-risk-high-bg", text: "text-risk-high", border: "border-risk-high", label: "Visok" },
  srednji: { bg: "bg-risk-medium-bg", text: "text-risk-medium", border: "border-risk-medium", label: "Srednji" },
  nizak: { bg: "bg-risk-low-bg", text: "text-risk-low", border: "border-risk-low", label: "Nizak" },
};

const IncidentDetail = ({ incident, onClose }: IncidentDetailProps) => {
  const risk = riskConfig[incident.nivo_rizika];
  const Icon = incident.tip === "požar" ? Flame : Activity;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className={`bg-card rounded-xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border-t-4 ${risk.border}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`${risk.bg} px-6 py-4`}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${risk.text} bg-card/50`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-foreground text-lg leading-tight">{incident.naziv}</h2>
                <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" />
                  {incident.lokacija}
                </div>
              </div>
            </div>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground text-xl leading-none p-1">×</button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Meta row */}
          <div className="flex flex-wrap gap-3">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${risk.bg} ${risk.text}`}>
              <AlertTriangle className="w-3 h-3" />
              Rizik: {risk.label}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {incident.datum}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground capitalize">
              {incident.tip === "požar" ? "🔥" : "🌍"} {incident.tip}
            </span>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-1">Opis</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{incident.detaljan_opis}</p>
          </div>

          {/* Recommendation */}
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Preporuka</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{incident.preporuka}</p>
          </div>

          {/* Source */}
          <p className="text-xs text-muted-foreground/60">Izvor: {incident.izvor}</p>
        </div>
      </div>
    </div>
  );
};

export default IncidentDetail;

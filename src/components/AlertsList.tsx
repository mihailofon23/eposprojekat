import { SerbiaIncident } from "@/types/incidents";
import { Flame, Activity, ChevronRight } from "lucide-react";

interface AlertsListProps {
  incidents: SerbiaIncident[];
  onSelectIncident: (incident: SerbiaIncident) => void;
}

const riskDot = {
  visok: "bg-risk-high",
  srednji: "bg-risk-medium",
  nizak: "bg-risk-low",
};

const AlertsList = ({ incidents, onSelectIncident }: AlertsListProps) => {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
        Aktivna upozorenja ({incidents.length})
      </h3>
      <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
        {incidents.map((inc) => {
          const Icon = inc.tip === "požar" ? Flame : Activity;
          return (
            <button
              key={inc.id}
              onClick={() => onSelectIncident(inc)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-card hover:bg-accent transition-colors text-left group border border-transparent hover:border-border"
            >
              <div className={`w-2 h-2 rounded-full ${riskDot[inc.nivo_rizika]} flex-shrink-0 ${inc.nivo_rizika === "visok" ? "animate-pulse-risk" : ""}`} />
              <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{inc.naziv}</p>
                <p className="text-xs text-muted-foreground truncate">{inc.lokacija}</p>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50 group-hover:text-foreground transition-colors flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default AlertsList;

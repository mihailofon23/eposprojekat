import { RiskLevel, IncidentType } from "@/types/incidents";
import { Flame, Activity } from "lucide-react";

interface FilterPanelProps {
  activeFilter: IncidentType | "sve";
  onFilterChange: (filter: IncidentType | "sve") => void;
}

const riskColors: Record<RiskLevel, { bg: string; text: string; label: string }> = {
  visok: { bg: "bg-risk-high-bg", text: "text-risk-high", label: "Visok rizik" },
  srednji: { bg: "bg-risk-medium-bg", text: "text-risk-medium", label: "Srednji rizik" },
  nizak: { bg: "bg-risk-low-bg", text: "text-risk-low", label: "Nizak rizik" },
};

const filters: { value: IncidentType | "sve"; label: string; icon?: React.ReactNode }[] = [
  { value: "sve", label: "Sve" },
  { value: "požar", label: "Požari", icon: <Flame className="w-3.5 h-3.5" /> },
  { value: "potres", label: "Potresi", icon: <Activity className="w-3.5 h-3.5" /> },
];

const FilterPanel = ({ activeFilter, onFilterChange }: FilterPanelProps) => {
  return (
    <div className="space-y-4">
      {/* Filter */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Filter
        </h3>
        <div className="flex gap-1.5">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => onFilterChange(f.value)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeFilter === f.value
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {f.icon}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
          Legenda rizika
        </h3>
        <div className="space-y-1.5">
          {(Object.entries(riskColors) as [RiskLevel, typeof riskColors[RiskLevel]][]).map(
            ([level, style]) => (
              <div key={level} className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${style.bg}`}>
                <div className={`w-2.5 h-2.5 rounded-full ${style.text} bg-current`} />
                <span className={`text-xs font-medium ${style.text}`}>{style.label}</span>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;

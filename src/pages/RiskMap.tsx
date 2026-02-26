import { useState, useMemo } from "react";
import MapView from "@/components/MapView";
import FilterPanel from "@/components/FilterPanel";
import AlertsList from "@/components/AlertsList";
import IncidentDetail from "@/components/IncidentDetail";
import serbiaData from "@/data/serbiaIncidents.json";
import { SerbiaIncident, IncidentType } from "@/types/incidents";
import { Filter, ChevronDown, ChevronUp } from "lucide-react";

const incidents = serbiaData as SerbiaIncident[];

const RiskMap = () => {
  const [filter, setFilter] = useState<IncidentType | "sve">("sve");
  const [selectedIncident, setSelectedIncident] = useState<SerbiaIncident | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);

  const filtered = useMemo(
    () => (filter === "sve" ? incidents : incidents.filter((i) => i.tip === filter)),
    [filter]
  );

  const handleMarkerClick = (incident: SerbiaIncident) => {
    setSelectedIncident(incident);
    setShowDetail(true);
  };

  const handleAlertClick = (incident: SerbiaIncident) => {
    setSelectedIncident(incident);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-64px-72px)] relative">
      {/* Side Panel */}
      <div
        className={`lg:w-80 bg-card border-r border-border flex-shrink-0 overflow-y-auto transition-all ${
          panelOpen ? "p-4" : "p-0 lg:w-0 overflow-hidden"
        }`}
      >
        {panelOpen && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                <h2 className="font-semibold text-foreground">Kontrole</h2>
              </div>
              <button
                onClick={() => setPanelOpen(false)}
                className="lg:hidden text-muted-foreground hover:text-foreground"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
            <FilterPanel activeFilter={filter} onFilterChange={setFilter} />
            <div className="border-t border-border pt-4">
              <AlertsList incidents={filtered} onSelectIncident={handleAlertClick} />
            </div>
          </div>
        )}
      </div>

      {/* Toggle for mobile */}
      {!panelOpen && (
        <button
          onClick={() => setPanelOpen(true)}
          className="absolute top-2 left-2 z-10 bg-card shadow-lg rounded-lg px-3 py-2 flex items-center gap-2 text-sm font-medium text-foreground border border-border"
        >
          <Filter className="w-4 h-4" />
          Filteri
          <ChevronDown className="w-3 h-3" />
        </button>
      )}

      {/* Map */}
      <div className="flex-1 relative">
        <MapView
          incidents={filtered}
          selectedIncident={selectedIncident}
          onMarkerClick={handleMarkerClick}
        />
      </div>

      {/* Detail Modal */}
      {showDetail && selectedIncident && (
        <IncidentDetail
          incident={selectedIncident}
          onClose={() => setShowDetail(false)}
        />
      )}
    </div>
  );
};

export default RiskMap;

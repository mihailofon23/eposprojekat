import { useState } from "react";
import defaultData from "@/data/globalDisasters.json";
import { GlobalDisaster } from "@/types/incidents";
import { Globe, ExternalLink, Flame, Activity, Calendar, MapPin, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const typeConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  požar: { icon: <Flame className="w-4 h-4" />, color: "bg-fire/10 text-fire" },
  potres: { icon: <Activity className="w-4 h-4" />, color: "bg-earthquake/10 text-earthquake" },
  poplava: { icon: <Activity className="w-4 h-4" />, color: "bg-primary/10 text-primary" },
  oluja: { icon: <Activity className="w-4 h-4" />, color: "bg-muted text-muted-foreground" },
};

async function fetchLiveData(): Promise<GlobalDisaster[]> {
  const results: GlobalDisaster[] = [];

  // 1) USGS Earthquake API — potpuno otvoren, bez auth
  try {
    const quakeRes = await fetch(
      "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson"
    );
    if (quakeRes.ok) {
      const quakeData = await quakeRes.json();
      const quakes = (quakeData.features || []).slice(0, 8).map((f: any, i: number) => ({
        id: `usgs-${f.id || i}`,
        datum: new Date(f.properties.time).toISOString().split("T")[0],
        lokacija: f.properties.place || "Nepoznato",
        zemlja: f.properties.place?.split(", ").pop() || "Nepoznato",
        tip: "potres",
        kratak_opis: `Zemljotres magnitude ${f.properties.mag} — ${f.properties.place}`,
        link: f.properties.url || "https://earthquake.usgs.gov",
      }));
      results.push(...quakes);
    }
  } catch (e) {
    console.warn("USGS API greška:", e);
  }

  // 2) NASA EONET API — potpuno otvoren, bez auth
  try {
    const eonetRes = await fetch(
      "https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=8&category=wildfires"
    );
    if (eonetRes.ok) {
      const eonetData = await eonetRes.json();
      const fires = (eonetData.events || []).map((ev: any, i: number) => ({
        id: `eonet-${ev.id || i}`,
        datum: ev.geometry?.[0]?.date?.split("T")[0] || "N/A",
        lokacija: ev.title || "Nepoznato",
        zemlja: ev.title?.split(",").pop()?.trim() || "Svet",
        tip: "požar",
        kratak_opis: ev.title || "Šumski požar",
        link: ev.sources?.[0]?.url || "https://eonet.gsfc.nasa.gov",
      }));
      results.push(...fires);
    }
  } catch (e) {
    console.warn("NASA EONET API greška:", e);
  }

  // Sortiraj po datumu desc
  results.sort((a, b) => b.datum.localeCompare(a.datum));
  return results;
}

const GlobalIncidents = () => {
  const [disasters, setDisasters] = useState<GlobalDisaster[]>(defaultData as GlobalDisaster[]);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const { toast } = useToast();

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const fresh = await fetchLiveData();
      if (fresh.length > 0) {
        setDisasters(fresh);
        setLastUpdated(new Date().toLocaleTimeString("sr-RS"));
        toast({ title: "Uspešno", description: `Učitano ${fresh.length} incidenata sa USGS i NASA API.` });
      } else {
        toast({ title: "Nema podataka", description: "API nije vratio rezultate. Prikazuju se prethodni podaci.", variant: "destructive" });
      }
    } catch (e) {
      toast({ title: "Greška", description: "Nije moguće učitati podatke. Prikazuju se prethodni podaci.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-4">
          <Globe className="w-4 h-4" />
          Globalni pregled
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Incidenti u svetu</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-5">
          Pregled aktuelnih prirodnih nepogoda širom sveta. Kliknite dugme ispod za učitavanje živih podataka sa USGS (potresi) i NASA EONET (požari) API-ja.
        </p>

        <div className="flex items-center justify-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Učitavanje..." : "Ažuriraj podatke"}
          </button>
          {lastUpdated && (
            <span className="text-xs text-muted-foreground">Poslednje ažuriranje: {lastUpdated}</span>
          )}
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50">
              <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Datum</th>
              <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Lokacija</th>
              <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tip</th>
              <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Opis</th>
              <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Izvor</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {disasters.map((d) => {
              const tc = typeConfig[d.tip] || { icon: null, color: "bg-muted text-muted-foreground" };
              return (
                <tr key={d.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3.5 text-sm text-muted-foreground whitespace-nowrap font-mono">{d.datum}</td>
                  <td className="px-5 py-3.5 text-sm font-medium text-foreground">{d.lokacija}</td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${tc.color}`}>
                      {tc.icon}
                      {d.tip}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground max-w-xs">{d.kratak_opis}</td>
                  <td className="px-5 py-3.5">
                    <a href={d.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                      Izvor <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {disasters.map((d) => {
          const tc = typeConfig[d.tip] || { icon: null, color: "bg-muted text-muted-foreground" };
          return (
            <div key={d.id} className="bg-card rounded-xl border border-border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${tc.color}`}>
                  {tc.icon}
                  {d.tip}
                </span>
                <span className="text-xs text-muted-foreground font-mono flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {d.datum}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                {d.lokacija}
              </div>
              <p className="text-sm text-muted-foreground">{d.kratak_opis}</p>
              <a href={d.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-medium">
                Pogledaj izvor <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GlobalIncidents;

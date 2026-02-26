import educationData from "@/data/educationContent.json";
import { EducationTopic } from "@/types/incidents";
import { Shield, CheckCircle } from "lucide-react";

const topics = educationData as Record<string, EducationTopic>;

const phaseColors: Record<string, { bg: string; border: string; icon: string }> = {
  "Pre požara": { bg: "bg-risk-medium-bg", border: "border-risk-medium/30", icon: "⚡" },
  "Tokom požara": { bg: "bg-risk-high-bg", border: "border-risk-high/30", icon: "🚨" },
  "Posle požara": { bg: "bg-risk-low-bg", border: "border-risk-low/30", icon: "✅" },
  "Pre potresa": { bg: "bg-risk-medium-bg", border: "border-risk-medium/30", icon: "⚡" },
  "Tokom potresa": { bg: "bg-risk-high-bg", border: "border-risk-high/30", icon: "🚨" },
  "Posle potresa": { bg: "bg-risk-low-bg", border: "border-risk-low/30", icon: "✅" },
};

const Education = () => (
  <div className="container mx-auto px-4 py-8 max-w-5xl">
    <div className="text-center mb-10">
      <div className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-medium mb-4">
        <Shield className="w-4 h-4" />
        Edukativni centar
      </div>
      <h1 className="text-3xl font-bold text-foreground mb-2">Kako postupiti u vanrednim situacijama</h1>
      <p className="text-muted-foreground max-w-2xl mx-auto">
        Naučite kako da se pripremite, reagujete i oporavite od prirodnih nepogoda. Informacije mogu spasiti živote.
      </p>
    </div>

    <div className="space-y-12">
      {Object.entries(topics).map(([key, topic]) => (
        <section key={key}>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">{topic.ikona}</span>
            <h2 className="text-2xl font-bold text-foreground">{topic.naslov}</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {topic.sekcije.map((sekcija) => {
              const style = phaseColors[sekcija.naslov] || { bg: "bg-muted", border: "border-border", icon: "📋" };
              return (
                <div
                  key={sekcija.naslov}
                  className={`rounded-xl border ${style.border} ${style.bg} p-5 transition-shadow hover:shadow-md`}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl">{style.icon}</span>
                    <h3 className="font-semibold text-foreground">{sekcija.naslov}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {sekcija.stavke.map((stavka, i) => (
                      <li key={i} className="flex gap-2.5 text-sm text-foreground/80 leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{stavka}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  </div>
);

export default Education;

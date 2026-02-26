export type IncidentType = "požar" | "potres";
export type RiskLevel = "nizak" | "srednji" | "visok";

export interface SerbiaIncident {
  id: string;
  tip: IncidentType;
  naziv: string;
  lokacija: string;
  koordinate: [number, number];
  nivo_rizika: RiskLevel;
  kratak_opis: string;
  detaljan_opis: string;
  preporuka: string;
  datum: string;
  izvor: string;
}

export interface GlobalDisaster {
  id: string;
  datum: string;
  lokacija: string;
  zemlja: string;
  tip: string;
  kratak_opis: string;
  link: string;
}

export interface EducationSection {
  naslov: string;
  stavke: string[];
}

export interface EducationTopic {
  naslov: string;
  ikona: string;
  sekcije: EducationSection[];
}

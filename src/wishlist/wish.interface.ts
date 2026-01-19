/* --- AUFGABE: Datenobjekt Wunsch --- */
export interface Wish {
  id: string; // Zur Identifizierung
  description: string;
  priority?: number;
  createdAt: Date;
}
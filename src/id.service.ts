import { Injectable } from '@nestjs/common';
@Injectable()
export class IdService {
  /* --- AUFGABE: Erstellt einen Service manuell --- */
  generateId(): string {
    // Einfache Zufalls-ID Generierung
    return Math.random().toString(36).substring(2, 15);
  }
}
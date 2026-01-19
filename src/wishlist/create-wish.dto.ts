import { IsNotEmpty, IsString } from 'class-validator';

/* --- AUFGABE: Validierung (Beschreibung darf nicht leer sein) --- */
export class CreateWishDto {
  @IsString()
  @IsNotEmpty({ message: 'Die Beschreibung darf nicht leer sein.' })
  description: string;
  priority?: number;
}
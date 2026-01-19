import { Injectable, NotFoundException } from '@nestjs/common';
import { Wish } from './wish.interface';
import { CreateWishDto } from './create-wish.dto';
import { IdService } from '../id.service';

@Injectable()
export class WishlistService {
  /* --- AUFGABE: Liste nur im Arbeitsspeicher halten --- */
  private wishes: Wish[] = [];

  // Injektion des manuellen ID-Services
  constructor(private readonly idService: IdService) {}

  /* --- AUFGABE: Einträge hinzufügen --- */
  create(createWishDto: CreateWishDto): Wish {
    const newWish: Wish = {
      id: this.idService.generateId(), // Nutzung des manuellen Services
      description: createWishDto.description,
      priority: createWishDto.priority || 1,
      createdAt: new Date(),
    };
    this.wishes.push(newWish);
    return newWish;
  }

  /* --- AUFGABE: Liste anzeigen --- */
  findAll(): Wish[] {
    return this.wishes;
  }

  /* --- AUFGABE: Einzelnen Wunsch zurückgeben & Fehlerbehandlung --- */
  findOne(id: string): Wish {
    const wish = this.wishes.find((w) => w.id === id);

    if (!wish) {
      // Wirft automatisch einen 404 Error zurück
      throw new NotFoundException(`Wunsch mit der ID "${id}" wurde nicht gefunden.`);
    }

    return wish;
  }
}
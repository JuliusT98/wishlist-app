import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { CreateWishDto } from './create-wish.dto';
import type { Wish } from './wish.interface';

@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  getAllWishes(): Wish[] {
    return this.wishlistService.findAll();
  }

  @Post()
  /* --- AUFGABE: Validierung (wird durch DTO und ValidationPipe ausgelöst) --- */
  createWish(@Body() createWishDto: CreateWishDto): Wish {
    return this.wishlistService.create(createWishDto);
  }

  /* --- AUFGABE: Einzelnen Wunsch abrufen --- */
  @Get(':id')
  getSingleWish(@Param('id') id: string): Wish {
    return this.wishlistService.findOne(id);
  }
}
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { WishlistController } from './wishlist/wishlist.controller';
import { WishlistService } from './wishlist/wishlist.service';
import { IdService } from './id.service';

@Module({
  imports: [
    // --- NEU: Statische Dateien konfigurieren ---
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
  ],
  controllers: [WishlistController],
  providers: [WishlistService, IdService],
})
export class AppModule {}
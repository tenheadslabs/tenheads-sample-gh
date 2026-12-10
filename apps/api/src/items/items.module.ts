import { Module } from '@nestjs/common';
import { ItemsController } from './items.controller';
import { InMemoryItemsRepository, ITEMS_REPOSITORY } from './items.repository';
import { ItemsService } from './items.service';

@Module({
  controllers: [ItemsController],
  providers: [ItemsService, { provide: ITEMS_REPOSITORY, useClass: InMemoryItemsRepository }],
})
export class ItemsModule {}

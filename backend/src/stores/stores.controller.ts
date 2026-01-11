import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { StoresService } from './stores.service';
import { Store } from './entities/store.entity';

@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) { }

  @Get()
  findAll() {
    return this.storesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.storesService.findOne(+id);
  }

  @Post()
  create(@Body() store: Partial<Store>) {
    return this.storesService.create(store);
  }
}

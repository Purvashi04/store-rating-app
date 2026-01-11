import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './entities/store.entity';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storesRepository: Repository<Store>,
  ) { }

  findAll() {
    return this.storesRepository.find({ relations: ['ratings'] });
  }

  findOne(id: number) {
    return this.storesRepository.findOne({ where: { id }, relations: ['ratings'] });
  }

  create(store: Partial<Store>) {
    return this.storesRepository.save(store);
  }
}

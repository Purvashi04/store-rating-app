import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './entities/rating.entity';
import { Store } from '../stores/entities/store.entity';

@Injectable()
export class RatingsService {
  constructor(
    @InjectRepository(Rating)
    private ratingsRepository: Repository<Rating>,
    @InjectRepository(Store)
    private storesRepository: Repository<Store>,
  ) { }

  async create(ratingDto: { storeId: number; score: number; comment?: string }) {
    const store = await this.storesRepository.findOne({ where: { id: ratingDto.storeId } });
    if (!store) {
      throw new NotFoundException('Store not found');
    }
    const rating = this.ratingsRepository.create({
      ...ratingDto,
      store,
    });
    return this.ratingsRepository.save(rating);
  }
}

import { Controller, Post, Body } from '@nestjs/common';
import { RatingsService } from './ratings.service';

@Controller('ratings')
export class RatingsController {
  constructor(private readonly ratingsService: RatingsService) { }

  @Post()
  create(@Body() createRatingDto: { storeId: number; score: number; comment?: string }) {
    return this.ratingsService.create(createRatingDto);
  }
}

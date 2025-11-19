import { Controller } from '@nestjs/common';
import { AdsPositionService } from './ads_position.service';

@Controller('ads-position')
export class AdsPositionController {
  constructor(private readonly adsPositionService: AdsPositionService) {}
}

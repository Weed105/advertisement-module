import { Controller } from '@nestjs/common';
import { AdsPositionService } from './adsPosition.service';

@Controller('ads-position')
export class AdsPositionController {
  constructor(private readonly adsPositionService: AdsPositionService) {}
}

import { Controller } from '@nestjs/common';
import { AdsServiceService } from './adsService.service';

@Controller('ads-service')
export class AdsServiceController {
  constructor(private readonly adsServiceService: AdsServiceService) {}
}

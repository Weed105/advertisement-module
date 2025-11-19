import { Controller } from '@nestjs/common';
import { AdsServiceService } from './ads_service.service';

@Controller('ads-service')
export class AdsServiceController {
  constructor(private readonly adsServiceService: AdsServiceService) {}
}

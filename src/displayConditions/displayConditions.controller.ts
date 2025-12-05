import { Controller } from '@nestjs/common';
import { DisplayConditionsService } from './displayConditions.service';

@Controller('display-conditions')
export class DisplayConditionsController {
  constructor(private readonly displayConditionsService: DisplayConditionsService) {}
}

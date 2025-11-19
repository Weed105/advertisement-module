import { Controller } from '@nestjs/common';
import { DisplayConditionsService } from './display_conditions.service';

@Controller('display-conditions')
export class DisplayConditionsController {
  constructor(private readonly displayConditionsService: DisplayConditionsService) {}
}

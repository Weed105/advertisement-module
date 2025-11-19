import { Controller } from '@nestjs/common';
import { ContragentService } from './contragent.service';

@Controller('contragent')
export class ContragentController {
  constructor(private readonly contragentService: ContragentService) {}
}

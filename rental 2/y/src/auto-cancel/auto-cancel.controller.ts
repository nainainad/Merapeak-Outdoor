import { Controller } from '@nestjs/common';
import { AutoCancelService } from './auto-cancel.service';

@Controller('auto-cancel')
export class AutoCancelController {
  constructor(private readonly autoCancelService: AutoCancelService) {}
}

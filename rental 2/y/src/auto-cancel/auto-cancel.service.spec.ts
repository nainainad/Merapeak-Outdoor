import { Test, TestingModule } from '@nestjs/testing';
import { AutoCancelService } from './auto-cancel.service';

describe('AutoCancelService', () => {
  let service: AutoCancelService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AutoCancelService],
    }).compile();

    service = module.get<AutoCancelService>(AutoCancelService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

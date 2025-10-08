import { Test, TestingModule } from '@nestjs/testing';
import { StatusPenyewaanService } from './status-penyewaan.service';

describe('StatusPenyewaanService', () => {
  let service: StatusPenyewaanService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatusPenyewaanService],
    }).compile();

    service = module.get<StatusPenyewaanService>(StatusPenyewaanService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

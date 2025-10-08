import { Test, TestingModule } from '@nestjs/testing';
import { AlatCampingService } from './alat-camping.service';

describe('AlatCampingService', () => {
  let service: AlatCampingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AlatCampingService],
    }).compile();

    service = module.get<AlatCampingService>(AlatCampingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

import { Test, TestingModule } from '@nestjs/testing';
import { AlatCampingController } from './alat-camping.controller';
import { AlatCampingService } from './alat-camping.service';

describe('AlatCampingController', () => {
  let controller: AlatCampingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AlatCampingController],
      providers: [AlatCampingService],
    }).compile();

    controller = module.get<AlatCampingController>(AlatCampingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

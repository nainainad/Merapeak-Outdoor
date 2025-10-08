import { Test, TestingModule } from '@nestjs/testing';
import { StatusPenyewaanController } from './status-penyewaan.controller';
import { StatusPenyewaanService } from './status-penyewaan.service';

describe('StatusPenyewaanController', () => {
  let controller: StatusPenyewaanController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatusPenyewaanController],
      providers: [StatusPenyewaanService],
    }).compile();

    controller = module.get<StatusPenyewaanController>(StatusPenyewaanController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

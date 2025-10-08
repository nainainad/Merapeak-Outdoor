import { Test, TestingModule } from '@nestjs/testing';
import { AutoCancelController } from './auto-cancel.controller';
import { AutoCancelService } from './auto-cancel.service';

describe('AutoCancelController', () => {
  let controller: AutoCancelController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AutoCancelController],
      providers: [AutoCancelService],
    }).compile();

    controller = module.get<AutoCancelController>(AutoCancelController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

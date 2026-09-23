import { Test, TestingModule } from '@nestjs/testing';
import { ChildfolderController } from './childfolder.controller';
import { ChildfolderService } from './childfolder.service';

describe('ChildfolderController', () => {
  let controller: ChildfolderController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChildfolderController],
      providers: [ChildfolderService],
    }).compile();

    controller = module.get<ChildfolderController>(ChildfolderController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

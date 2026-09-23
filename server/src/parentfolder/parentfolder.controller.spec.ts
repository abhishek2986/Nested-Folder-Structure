import { Test, TestingModule } from '@nestjs/testing';
import { ParentfolderController } from './parentfolder.controller';
import { ParentfolderService } from './parentfolder.service';

describe('ParentfolderController', () => {
  let controller: ParentfolderController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ParentfolderController],
      providers: [ParentfolderService],
    }).compile();

    controller = module.get<ParentfolderController>(ParentfolderController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

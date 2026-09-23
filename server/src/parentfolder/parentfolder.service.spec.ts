import { Test, TestingModule } from '@nestjs/testing';
import { ParentfolderService } from './parentfolder.service';

describe('ParentfolderService', () => {
  let service: ParentfolderService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ParentfolderService],
    }).compile();

    service = module.get<ParentfolderService>(ParentfolderService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

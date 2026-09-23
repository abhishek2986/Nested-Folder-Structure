import { Test, TestingModule } from '@nestjs/testing';
import { ChildfolderService } from './childfolder.service';

describe('ChildfolderService', () => {
  let service: ChildfolderService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ChildfolderService],
    }).compile();

    service = module.get<ChildfolderService>(ChildfolderService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

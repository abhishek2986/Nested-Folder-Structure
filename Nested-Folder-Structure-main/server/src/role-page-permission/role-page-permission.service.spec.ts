import { Test, TestingModule } from '@nestjs/testing';
import { RolePagePermissionService } from './role-page-permission.service';

describe('RolePagePermissionService', () => {
  let service: RolePagePermissionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RolePagePermissionService],
    }).compile();

    service = module.get<RolePagePermissionService>(RolePagePermissionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

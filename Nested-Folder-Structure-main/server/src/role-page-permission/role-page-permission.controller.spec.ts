import { Test, TestingModule } from '@nestjs/testing';
import { RolePagePermissionController } from './role-page-permission.controller';
import { RolePagePermissionService } from './role-page-permission.service';

describe('RolePagePermissionController', () => {
  let controller: RolePagePermissionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RolePagePermissionController],
      providers: [RolePagePermissionService],
    }).compile();

    controller = module.get<RolePagePermissionController>(RolePagePermissionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

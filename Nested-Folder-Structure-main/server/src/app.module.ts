import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FolderModule } from './folder/folder.module';
import { Folder } from './folder/entities/folder.entity';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { RoleModule } from './role/role.module';
import { Role } from './role/entities/role.entity';
import { PageModule } from './page/page.module';
import { PermissionModule } from './permission/permission.module';
import { RolePagePermissionModule } from './role-page-permission/role-page-permission.module';
import { Page } from './page/entities/page.entity';
import { Permission } from './permission/entities/permission.entity';
import { RolePagePermission } from './role-page-permission/entities/role-page-permission.entity';
import { AuthModule } from './auth/authmodule';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Ap298605@05',
      database: 'FolderManagement',
      entities: [Folder, User, Role, Page, Permission, RolePagePermission],
      synchronize: true,
    }),
    FolderModule,
    UserModule,
    RoleModule,
    PageModule,
    PermissionModule,
    RolePagePermissionModule,
    AuthModule,
  ],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}

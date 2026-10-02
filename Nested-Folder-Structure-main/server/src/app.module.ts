import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FolderModule } from './folder/folder.module';
import { Folder } from './folder/entities/folder.entity';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';
import { RoleModule } from './role/role.module';
import { Role } from './role/entities/role.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Ap298605@05',
      database: 'FolderManagement',
      entities: [Folder,User,Role],
      synchronize: true,
    }),
    FolderModule,
    UserModule,
    RoleModule,
  ],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}

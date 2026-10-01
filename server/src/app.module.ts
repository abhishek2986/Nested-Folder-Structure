import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FolderModule } from './folder/folder.module';
import { Folder } from './folder/entities/folder.entity';
import { UserModule } from './user/user.module';
import { User } from './user/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Ap298605@05',
      database: 'FolderManagement',
      entities: [Folder,User],
      synchronize: true,
    }),
    FolderModule,
    UserModule,
  ],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}

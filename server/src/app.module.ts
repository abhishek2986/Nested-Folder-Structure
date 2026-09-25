import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FolderModule } from './folder/folder.module';
import { Folder } from './folder/entities/folder.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Ab298605',
      database: 'FolderManagement',
      entities: [Folder],
      synchronize: true,
    }),
    FolderModule,
  ],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}

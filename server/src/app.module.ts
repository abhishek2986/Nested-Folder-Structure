import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { ParentfolderModule } from './parentfolder/parentfolder.module';
import { ChildfolderModule } from './childfolder/childfolder.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParentFolder } from './parentfolder/entities/parentfolder.entity';
import { ChildFolder } from './childfolder/entities/childfolder.entity';

@Module({
  imports: [TypeOrmModule.forRoot({
     type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "Ap298605@05",
  database: "FolderManagement",
  entities: [ParentFolder,ChildFolder],
  synchronize: true,
  }
),ParentfolderModule, ChildfolderModule,],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}

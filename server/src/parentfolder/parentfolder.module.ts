import { Module } from '@nestjs/common';
import { ParentfolderService } from './parentfolder.service';
import { ParentfolderController } from './parentfolder.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParentFolder } from './entities/parentfolder.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ParentFolder])], 
  controllers: [ParentfolderController],
  providers: [ParentfolderService],
})
export class ParentfolderModule {}

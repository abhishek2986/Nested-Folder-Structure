import { Module } from '@nestjs/common';
import { ChildfolderService } from './childfolder.service';
import { ChildfolderController } from './childfolder.controller';
import { ChildFolder } from './entities/childfolder.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports:[TypeOrmModule.forFeature([ChildFolder])], 
  controllers: [ChildfolderController],
  providers: [ChildfolderService],
})
export class ChildfolderModule {}

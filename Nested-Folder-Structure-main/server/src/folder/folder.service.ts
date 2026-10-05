import { Injectable } from '@nestjs/common';
import { CreateFolderDto } from './dto/create-folder.dto';
import { UpdateFolderDto } from './dto/update-folder.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Folder } from './entities/folder.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FolderService {
  constructor(
    @InjectRepository(Folder) private folderrepository: Repository<Folder>,
  ) {}
  create(createFolderDto: CreateFolderDto) {
    return this.folderrepository.save(createFolderDto);
  }

  findAll() {
    return this.folderrepository.find({order: { id: 'ASC' }});
  }

  findOne(id: number) {
    return `This action returns a #${id} folder`;
  }

  update(id: number, updateFolderDto: UpdateFolderDto) {
    return this.folderrepository.update(id, updateFolderDto);
  }

  remove(id: number) {
    return this.folderrepository.delete(id);
  }
}

import { Injectable } from '@nestjs/common';
import { CreateParentfolderDto } from './dto/create-parentfolder.dto';
import { UpdateParentfolderDto } from './dto/update-parentfolder.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ParentFolder } from './entities/parentfolder.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ParentfolderService {
  constructor(@InjectRepository(ParentFolder) private parentrepository:Repository<ParentFolder>){}

  create(createParentfolderDto: CreateParentfolderDto) {
    return this.parentrepository.save(createParentfolderDto);
  }

  findAll() {
    return this.parentrepository.find({order:{
    id: 'DESC',
    }});
  }

  findOne(id: number) {
    return `This action returns a #${id} parentfolder`;
  }

  update(id: number, updateParentfolderDto: UpdateParentfolderDto) {
    return `This action updates a #${id} parentfolder`;
  }

  remove(id: number) {
    return `This action removes a #${id} parentfolder`;
  }
}

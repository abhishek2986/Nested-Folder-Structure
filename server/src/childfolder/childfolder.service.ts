import { Injectable } from '@nestjs/common';
import { CreateChildfolderDto } from './dto/create-childfolder.dto';
import { UpdateChildfolderDto } from './dto/update-childfolder.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ChildFolder } from './entities/childfolder.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ChildfolderService {
  constructor(@InjectRepository(ChildFolder) private childrepository:Repository<ChildFolder>){}
  create(createChildfolderDto: CreateChildfolderDto) {
    return 'This action adds a new childfolder';
  }

  findAll() {
     return this.childrepository.find({order:{
    id: 'DESC',
    }, relations: { parentfolder: true },});
  }

  findOne(id: number) {
    return `This action returns a #${id} childfolder`;
  }

  update(id: number, updateChildfolderDto: UpdateChildfolderDto) {
    return `This action updates a #${id} childfolder`;
  }

  remove(id: number) {
    return `This action removes a #${id} childfolder`;
  }
}

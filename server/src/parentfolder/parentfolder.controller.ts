import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ParentfolderService } from './parentfolder.service';
import { CreateParentfolderDto } from './dto/create-parentfolder.dto';
import { UpdateParentfolderDto } from './dto/update-parentfolder.dto';

@Controller('parentfolder')
export class ParentfolderController {
  constructor(private readonly parentfolderService: ParentfolderService) {}

  @Post()
  create(@Body() createParentfolderDto: CreateParentfolderDto) {
    return this.parentfolderService.create(createParentfolderDto);
  }

  @Get()                                                                                    
  findAll() {
    return this.parentfolderService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.parentfolderService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateParentfolderDto: UpdateParentfolderDto) {
    return this.parentfolderService.update(+id, updateParentfolderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.parentfolderService.remove(+id);
  }
}

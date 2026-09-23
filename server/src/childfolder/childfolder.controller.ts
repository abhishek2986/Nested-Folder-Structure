import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ChildfolderService } from './childfolder.service';
import { CreateChildfolderDto } from './dto/create-childfolder.dto';
import { UpdateChildfolderDto } from './dto/update-childfolder.dto';

@Controller('childfolder')
export class ChildfolderController {
  constructor(private readonly childfolderService: ChildfolderService) {}

  @Post()
  create(@Body() createChildfolderDto: CreateChildfolderDto) {
    return this.childfolderService.create(createChildfolderDto);
  }

  @Get()
  findAll() {
    return this.childfolderService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.childfolderService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateChildfolderDto: UpdateChildfolderDto) {
    return this.childfolderService.update(+id, updateChildfolderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.childfolderService.remove(+id);
  }
}

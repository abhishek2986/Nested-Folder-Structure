import { PartialType } from '@nestjs/mapped-types';
import { CreateFolderDto } from './create-folder.dto';
import { IsInt, IsString, MinLength } from 'class-validator';

export class UpdateFolderDto extends PartialType(CreateFolderDto) {
  @MinLength(3, {
    message: 'Title is too short',
  })
  @IsString()
  title: string;
  @IsInt()
  parentId: number;
}

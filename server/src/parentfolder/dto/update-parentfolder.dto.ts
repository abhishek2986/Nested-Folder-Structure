import { PartialType } from '@nestjs/mapped-types';
import { CreateParentfolderDto } from './create-parentfolder.dto';

export class UpdateParentfolderDto extends PartialType(CreateParentfolderDto) {}

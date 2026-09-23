import { PartialType } from '@nestjs/mapped-types';
import { CreateChildfolderDto } from './create-childfolder.dto';

export class UpdateChildfolderDto extends PartialType(CreateChildfolderDto) {}

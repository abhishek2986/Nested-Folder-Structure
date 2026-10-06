import { IsString } from 'class-validator';

export class CreatePageDto {
  @IsString()
  page_name: string;
}

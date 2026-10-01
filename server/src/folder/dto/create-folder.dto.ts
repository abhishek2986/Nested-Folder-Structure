import { MinLength } from "class-validator";

export class CreateFolderDto {
    @MinLength(3, {
        message: 'Title is too short',
      })
  title: string;
  parentId: number;
}

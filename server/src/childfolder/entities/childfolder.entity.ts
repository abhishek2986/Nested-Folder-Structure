import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { ParentFolder } from '../../parentfolder/entities/parentfolder.entity';

@Entity()
export class ChildFolder {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  title: string;

  @ManyToOne(() => ParentFolder, (parentfolder) => parentfolder.childfolder)
  parentfolder:ParentFolder
}

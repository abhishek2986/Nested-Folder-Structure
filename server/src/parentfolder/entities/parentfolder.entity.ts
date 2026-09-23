import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { ChildFolder } from '../../childfolder/entities/childfolder.entity';

@Entity()
export class ParentFolder {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  title!: string;

  @OneToMany(() => ChildFolder, (childfolder) => childfolder.parentfolder)
  childfolder: ChildFolder[];
}

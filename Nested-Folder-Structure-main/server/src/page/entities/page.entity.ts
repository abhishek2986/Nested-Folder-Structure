import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RolePagePermission } from '../../role-page-permission/entities/role-page-permission.entity';

@Entity()
export class Page {
  @PrimaryGeneratedColumn()
  pageid: number;

  @Column()
  page_name: string;

  @OneToMany(
    () => RolePagePermission,
    (rolePagePermission) => rolePagePermission.page,
  )
  rolePagePermission: RolePagePermission[];
}
